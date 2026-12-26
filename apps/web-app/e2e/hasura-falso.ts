import { randomBytes } from 'node:crypto'
import { createServer } from 'node:http'
// Las mismas piezas de las pruebas de core-service: el Hasura simulado con sus
// reglas y el hash de contraseñas de core-service.
import { crearHashContrasena } from '../../core-service/src/auth/contrasenas.ts'
import { HasuraError } from '../../core-service/src/hasura/hasura.errors.ts'
import { HasuraSimulado } from '../../core-service/test/hasura-simulado.ts'
import { PUERTO_HASURA, SECRETO_HASURA } from '../playwright.config.ts'

export const CORREO = 'titular@ejemplo.test'
// Otra cuenta, con la misma contraseña, para probar dos cuentas en un mismo navegador.
export const CORREO_SEGUNDA = 'segunda@ejemplo.test'
// core-service acepta 5 ingresos por minuto y por correo, y cada prueba ingresa al menos una vez: las
// que siguen usan su propia cuenta, con su taxi (`id` 3).
export const CORREO_FECHAS = 'fechas@ejemplo.test'
// La de las pruebas de sesión vencida, con el taxi de `id` 4.
export const CORREO_VENCIDA = 'vencida@ejemplo.test'
// La de la prueba de «Administrar» categorías, con el taxi de `id` 5.
export const CORREO_CATEGORIAS = 'categorias@ejemplo.test'
// Las de los hallazgos de la revisión de código del 22/12/2026, con los taxis de `id` 6 y 7.
export const CORREO_BORRADOR = 'borrador@ejemplo.test'
export const CORREO_RENOVAR = 'renovar@ejemplo.test'
// La de la ficha de un particular sin inDrive, el de `id` 8.
export const CORREO_PARTICULAR = 'particular@ejemplo.test'

// La del ahorro automático de la prima, con el taxi de `id` 9.
export const CORREO_AHORRO = 'ahorro@ejemplo.test'

// El taxi de una cuenta, con su mismo `id`.
function taxi(id: number, placa: string) {
  return {
    id, usuario_id: id, placa, marca: 'Vehículo de ejemplo', modelo: 'Taxi', tipo: 'TAXI' as const,
    habilitado_indrive: false, conductor: 'Conductor de ejemplo', cuota_diaria: 60000, activo: true,
  }
}

// Arranca antes del recorrido y lo apaga al terminar. La contraseña es nueva en
// cada corrida y no se guarda: el recorrido la lee de CONTRASENA_E2E.
export default async function encenderHasuraFalso() {
  const contrasena = randomBytes(18).toString('base64url')
  process.env.CONTRASENA_E2E = contrasena
  const contrasena_hash = await crearHashContrasena(contrasena)
  const hasura = new HasuraSimulado(
    [
      { id: 1, nombre: 'Titular de prueba', correo: CORREO, activo: true, contrasena_hash },
      { id: 2, nombre: 'Segunda titular', correo: CORREO_SEGUNDA, activo: true, contrasena_hash },
      { id: 3, nombre: 'Titular de las fechas', correo: CORREO_FECHAS, activo: true, contrasena_hash },
      { id: 4, nombre: 'Titular con la sesión vencida', correo: CORREO_VENCIDA, activo: true, contrasena_hash },
      { id: 5, nombre: 'Titular de las categorías', correo: CORREO_CATEGORIAS, activo: true, contrasena_hash },
      { id: 6, nombre: 'Titular de los borradores', correo: CORREO_BORRADOR, activo: true, contrasena_hash },
      { id: 7, nombre: 'Titular de las renovaciones', correo: CORREO_RENOVAR, activo: true, contrasena_hash },
      { id: 8, nombre: 'Titular del particular', correo: CORREO_PARTICULAR, activo: true, contrasena_hash },
      { id: 9, nombre: 'Titular del ahorro', correo: CORREO_AHORRO, activo: true, contrasena_hash },
    ],
    [
      taxi(1, 'XYZ789'), taxi(3, 'FEC333'), taxi(4, 'VEN444'), taxi(5, 'CAT555'), taxi(6, 'BOR666'), taxi(7, 'REN777'), taxi(9, 'AHO999'),
      { ...taxi(8, 'PAR888'), modelo: 'Particular', tipo: 'PARTICULAR', conductor: null, cuota_diaria: null },
    ],
  )
  hasura.categorias.push(
    { id: 1, usuario_id: 1, nombre: 'Lavado', activo: true },
    { id: 3, usuario_id: 3, nombre: 'Lavado', activo: true },
    { id: 4, usuario_id: 4, nombre: 'Lavado', activo: true },
    { id: 5, usuario_id: 5, nombre: 'Lavado', activo: true },
    { id: 7, usuario_id: 7, nombre: 'Lavado', activo: true },
    { id: 8, usuario_id: 8, nombre: 'Lavado', activo: true },
    { id: 9, usuario_id: 9, nombre: 'Ahorro prima conductor', activo: true, es_ahorro_prima: true },
  )

  const servidor = createServer((peticion, respuesta) => {
    let cuerpo = ''
    peticion.on('data', (parte: Buffer) => { cuerpo += String(parte) })
    peticion.on('end', () => {
      const responder = (datos: unknown) => {
        respuesta.writeHead(200, { 'Content-Type': 'application/json' })
        respuesta.end(JSON.stringify(datos))
      }
      if (peticion.headers['x-hasura-admin-secret'] !== SECRETO_HASURA) {
        responder({ errors: [{ message: 'invalid x-hasura-admin-secret', extensions: { code: 'access-denied' } }] })
        return
      }
      const { query, variables } = JSON.parse(cuerpo) as { query: string; variables?: Record<string, unknown> }
      hasura.request(query, variables).then(
        (data) => responder({ data }),
        // Como Hasura: el código en extensions.code y, si la base rechazó un dato,
        // el nombre de la restricción en el mensaje, donde core-service lo busca.
        (error: unknown) => responder({ errors: [error instanceof HasuraError
          ? { message: error.restricciones.map((r) => `constraint "${r}"`).join(' ') || error.message, extensions: { code: error.codes[0] ?? 'unexpected' } }
          : { message: 'error del Hasura falso', extensions: { code: 'unexpected' } }] }),
      )
    })
  })
  await new Promise<void>((listo, fallo) => {
    servidor.once('error', fallo)
    servidor.listen(PUERTO_HASURA, 'localhost', listo)
  })
  return () => new Promise<void>((listo) => servidor.close(() => listo()))
}
