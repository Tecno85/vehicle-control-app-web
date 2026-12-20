import type { DatosIngreso, Ingreso, TipoIngreso } from '../../types/vehiculo.ts'
import {
  ENTERO_MAXIMO,
  formatearMiles,
  MENSAJE_PUNTOS_MAL_PUESTOS,
  puntosMalPuestos,
  sinSeparadores,
} from '../../utils/formato.ts'
import { esFechaValida, fechaHoy } from '../../utils/fechas.ts'

// Estado del formulario de ingreso y sus reglas. Son las mismas de
// core-service, con sus mensajes, para avisar antes de enviar; core-service
// las vuelve a revisar al recibir los datos.

export interface ValoresIngreso {
  fecha: string
  // Texto tal como se escribe, por ejemplo «60.000».
  valor: string
  motivo: string
  nota: string
}

export type CampoIngreso = keyof ValoresIngreso
export type ErroresIngreso = Partial<Record<CampoIngreso, string>>

// Lo que el formulario necesita saber del ingreso: el taxi compara el valor
// con su cuota de referencia; inDrive no tiene cuota ni motivo.
export interface ReglasIngreso {
  tipo: TipoIngreso
  cuotaReferencia: number | null
}

// En el orden de la pantalla: el foco va al primero que tenga un error.
const ORDEN: CampoIngreso[] = ['fecha', 'valor', 'motivo', 'nota']
const LARGO_MAXIMO = 500

// Un ingreso nuevo del taxi empieza con la cuota escrita: el día normal se guarda con un toque y, si
// ese día recibió otro valor, se cambia y se cuenta el motivo (lo aprobó Katerin en la sesión 27).
// inDrive no tiene cuota y empieza vacío. Al editar, se conserva lo guardado.
export function valoresIniciales(ingreso?: Ingreso, cuota: number | null = null, fecha = fechaHoy()): ValoresIngreso {
  if (!ingreso) return { fecha, valor: cuota === null ? '' : formatearMiles(cuota), motivo: '', nota: '' }
  return {
    fecha: ingreso.fecha,
    valor: formatearMiles(ingreso.valor),
    motivo: ingreso.motivo ?? '',
    nota: ingreso.nota ?? '',
  }
}

// Después de guardar un día atrasado, el formulario propone el siguiente día sin ingreso, para poner
// al día varios días seguidos sin cambiar la fecha cada vez. Salta los que ya tienen ingreso y no pasa
// de hoy; si no queda ninguno, o si se guardó el de hoy, devuelve null y se propone hoy (segunda parte
// de UX9 de la auditoría de UX/UI de la sesión 28, aprobada por Katerin).
export function siguienteDiaSinIngreso(guardada: string, conIngreso: Iterable<string>, hoy = fechaHoy()): string | null {
  const ocupados = new Set(conIngreso)
  const dia = new Date(`${guardada}T00:00:00Z`)
  for (;;) {
    dia.setUTCDate(dia.getUTCDate() + 1)
    const fecha = dia.toISOString().slice(0, 10)
    if (fecha >= hoy) return null
    if (!ocupados.has(fecha)) return fecha
  }
}

export function camposVisibles(reglas: ReglasIngreso): CampoIngreso[] {
  return reglas.tipo === 'TAXI' ? ORDEN : ORDEN.filter((campo) => campo !== 'motivo')
}

// El valor como número, o null si todavía no es un valor válido.
function valorNumerico(valor: string): number | null {
  const limpio = sinSeparadores(valor)
  return !puntosMalPuestos(valor) && /^\d+$/.test(limpio) && Number(limpio) <= ENTERO_MAXIMO ? Number(limpio) : null
}

// En el taxi, el motivo es obligatorio si el valor es distinto de la cuota.
export function exigeMotivo(valores: ValoresIngreso, reglas: ReglasIngreso): boolean {
  if (reglas.tipo !== 'TAXI') return false
  const valor = valorNumerico(valores.valor)
  return valor !== null && valor !== reglas.cuotaReferencia
}

export function validarCampo(campo: CampoIngreso, valores: ValoresIngreso, reglas: ReglasIngreso): string | undefined {
  switch (campo) {
    case 'fecha':
      if (!esFechaValida(valores.fecha)) return 'Escribe una fecha válida.'
      if (valores.fecha > fechaHoy()) return 'La fecha no puede ser posterior a hoy.'
      return undefined
    case 'valor': {
      const valor = sinSeparadores(valores.valor)
      if (!valor) return 'Escribe el valor recibido. Puede ser 0.'
      if (puntosMalPuestos(valores.valor)) return MENSAJE_PUNTOS_MAL_PUESTOS
      if (/^-\d+$/.test(valor)) return 'El valor no puede ser negativo.'
      if (!/^\d+$/.test(valor)) return 'Escribe el valor recibido en pesos, sin decimales.'
      if (Number(valor) > ENTERO_MAXIMO) return 'El valor es demasiado alto.'
      return undefined
    }
    case 'motivo':
      if (exigeMotivo(valores, reglas) && !valores.motivo.trim()) {
        return 'Escribe el motivo porque el valor recibido es distinto de la cuota.'
      }
      return valores.motivo.trim().length > LARGO_MAXIMO ? 'El motivo tiene hasta 500 caracteres.' : undefined
    case 'nota':
      return valores.nota.trim().length > LARGO_MAXIMO ? 'La nota tiene hasta 500 caracteres.' : undefined
  }
}

export function validar(valores: ValoresIngreso, reglas: ReglasIngreso): ErroresIngreso {
  const errores: ErroresIngreso = {}
  for (const campo of camposVisibles(reglas)) {
    const mensaje = validarCampo(campo, valores, reglas)
    if (mensaje) errores[campo] = mensaje
  }
  return errores
}

export function primerCampoConError(errores: ErroresIngreso): CampoIngreso | undefined {
  return ORDEN.find((campo) => errores[campo])
}

// Separa los mensajes por campo de core-service: los de un campo que está en
// pantalla van debajo de él; si queda alguno sin campo, se muestra el aviso general.
export function erroresDelServidor(
  campos: Record<string, string> | undefined,
  reglas: ReglasIngreso,
): { errores: ErroresIngreso; sinCampo: boolean } {
  const errores: ErroresIngreso = {}
  let sinCampo = false
  const visibles: string[] = camposVisibles(reglas)
  for (const [nombre, mensaje] of Object.entries(campos ?? {})) {
    if (visibles.includes(nombre)) errores[nombre as CampoIngreso] = mensaje
    else sinCampo = true
  }
  return { errores, sinCampo }
}

// Solo se llama con datos válidos. inDrive no envía motivo: así, al editar,
// no se borra uno que se haya guardado antes.
export function datosParaEnviar(valores: ValoresIngreso, reglas: ReglasIngreso): DatosIngreso {
  return {
    fecha: valores.fecha,
    valor: Number(sinSeparadores(valores.valor)),
    ...(reglas.tipo === 'TAXI' ? { motivo: valores.motivo.trim() } : {}),
    nota: valores.nota.trim(),
  }
}
