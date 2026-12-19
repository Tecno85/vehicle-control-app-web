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
    ],
    [{
      id: 1, usuario_id: 1, placa: 'XYZ789', marca: 'Vehículo de ejemplo', modelo: 'Taxi', tipo: 'TAXI',
      habilitado_indrive: false, conductor: 'Conductor de ejemplo', cuota_diaria: 60000, activo: true,
    }],
  )
  hasura.categorias.push({ id: 1, usuario_id: 1, nombre: 'Lavado', activo: true })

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
