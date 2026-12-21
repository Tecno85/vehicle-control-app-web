import type { DatosDocumento, Documento, TipoDocumento } from '../../types/documento.ts'
import { esFechaValida } from '../../utils/fechas.ts'
import { NOMBRE_TIPO } from './documento-formato.ts'

// Estado del formulario de documento y sus reglas. Son las mismas de
// core-service, con sus mensajes, para avisar antes de enviar; core-service las
// vuelve a revisar al recibir los datos.

export interface ValoresDocumento {
  // Vacío mientras no se elige.
  tipo: '' | TipoDocumento
  nombre: string
  vencimiento: string
}

export type CampoDocumento = keyof ValoresDocumento
export type ErroresDocumento = Partial<Record<CampoDocumento, string>>

// En el orden de la pantalla: el foco va al primero que tenga un error.
const ORDEN: CampoDocumento[] = ['tipo', 'vencimiento', 'nombre']
export const LARGO_NOMBRE_DOCUMENTO = 80

// Al renovar, el formulario nuevo empieza con el tipo del documento que se renueva.
// El nombre que se propone con el tipo y el año del vencimiento, «SOAT 2027», como sugiere la ayuda
// del campo; vacío mientras falte alguno de los dos (UX19 de la auditoría de UX/UI de la sesión 28).
export function nombrePropuesto({ tipo, vencimiento }: Pick<ValoresDocumento, 'tipo' | 'vencimiento'>): string {
  return tipo && esFechaValida(vencimiento) ? `${NOMBRE_TIPO[tipo]} ${vencimiento.slice(0, 4)}` : ''
}

export function valoresIniciales(documento?: Documento, tipo: '' | TipoDocumento = ''): ValoresDocumento {
  if (!documento) return { tipo, nombre: '', vencimiento: '' }
  return { tipo: documento.tipo, nombre: documento.nombre, vencimiento: documento.vencimiento }
}

// Un vencimiento ya pasado es válido: así se anota un documento que ya venció.
export function validarCampo(campo: CampoDocumento, valores: ValoresDocumento): string | undefined {
  switch (campo) {
    case 'tipo':
      return valores.tipo ? undefined : 'Elige SOAT o tecnomecánica.'
    case 'nombre': {
      const nombre = valores.nombre.trim()
      if (!nombre) return 'Escribe el nombre del documento.'
      return nombre.length > LARGO_NOMBRE_DOCUMENTO ? 'El nombre tiene hasta 80 caracteres.' : undefined
    }
    case 'vencimiento':
      return esFechaValida(valores.vencimiento) ? undefined : 'Escribe una fecha válida.'
  }
}

export function validar(valores: ValoresDocumento): ErroresDocumento {
  const errores: ErroresDocumento = {}
  for (const campo of ORDEN) {
    const mensaje = validarCampo(campo, valores)
    if (mensaje) errores[campo] = mensaje
  }
  return errores
}

export function primerCampoConError(errores: ErroresDocumento): CampoDocumento | undefined {
  return ORDEN.find((campo) => errores[campo])
}

// Separa los mensajes por campo de core-service: los de un campo del
// formulario van debajo de él; si queda alguno sin campo, se muestra el aviso general.
export function erroresDelServidor(campos: Record<string, string> | undefined): { errores: ErroresDocumento; sinCampo: boolean } {
  const errores: ErroresDocumento = {}
  let sinCampo = false
  for (const [nombre, mensaje] of Object.entries(campos ?? {})) {
    if ((ORDEN as string[]).includes(nombre)) errores[nombre as CampoDocumento] = mensaje
    else sinCampo = true
  }
  return { errores, sinCampo }
}

// Solo se llama con datos válidos.
export function datosParaEnviar(valores: ValoresDocumento): DatosDocumento {
  return { tipo: valores.tipo as TipoDocumento, nombre: valores.nombre.trim(), vencimiento: valores.vencimiento }
}
