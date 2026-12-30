import type { Documento, EstadoDocumento, TipoDocumento } from '../../types/documento.ts'
import { formatearFecha } from '../../utils/fechas.ts'

export const NOMBRE_TIPO: Record<TipoDocumento, string> = {
  SOAT: 'SOAT',
  TECNOMECANICA: 'Tecnomecánica',
}

// El texto de la etiqueta de estado. Se lee siempre: el color no es lo único
// que distingue un estado de otro.
export const NOMBRE_ESTADO: Record<EstadoDocumento, string> = {
  VIGENTE: 'Vigente',
  POR_VENCER: 'Por vencer',
  VENCIDO: 'Vencido',
  RENOVADO: 'Renovado',
}

// Los últimos días antes del vencimiento en que el plazo va en ámbar (sesión 38). Es solo visual:
// cuándo un documento está por vencer lo decide core-service.
const DIAS_EN_AMBAR = 7

// El color del estado, de la paleta del tema: rojo solo lo vencido, ámbar en la última semana,
// verde lo vigente y gris si no se ha registrado. Entre 8 y 15 días va en el color del texto.
export function colorEstado(documento: Pick<Documento, 'estado' | 'dias'> | null): string {
  if (!documento) return 'text.secondary'
  if (documento.estado === 'VENCIDO') return 'error.main'
  if (documento.estado === 'VIGENTE') return 'success.main'
  if (documento.estado === 'POR_VENCER' && documento.dias <= DIAS_EN_AMBAR) return 'warning.main'
  return 'text.primary'
}

// Cómo se nombra un documento en los botones y en el diálogo: «el SOAT «SOAT
// 2027»», «la tecnomecánica «Revisión 2026»».
export function nombreDelDocumento(documento: Pick<Documento, 'tipo' | 'nombre'>): string {
  return documento.tipo === 'SOAT' ? `el SOAT «${documento.nombre}»` : `la tecnomecánica «${documento.nombre}»`
}

// Cuánto falta o cuánto pasó, con los días que calcula core-service: «Vence hoy»,
// «Vence mañana», «Vence en 9 días», «Venció ayer», «Venció hace 3 días».
// No usa Intl.RelativeTimeFormat porque en español dice «dentro de 9 días» y
// «pasado mañana», que se leen menos directos en un aviso.
export function textoPlazo(dias: number): string {
  if (dias === 0) return 'Vence hoy'
  if (dias === 1) return 'Vence mañana'
  if (dias === -1) return 'Venció ayer'
  return dias > 0 ? `Vence en ${dias} días` : `Venció hace ${-dias} días`
}

// Lo que dice el detalle del vehículo para cada tipo: hasta cuándo está
// vigente, cuánto falta o cuánto pasó, o que no se ha registrado.
export function textoEstadoActual(documento: Documento | null): string {
  if (!documento) return 'Sin registrar'
  if (documento.estado === 'VIGENTE') return `Vigente hasta el ${formatearFecha(documento.vencimiento)}`
  return textoPlazo(documento.dias)
}

// Lo que dice la bitácora de documentos: la misma frase del detalle del vehículo, con la fecha
// para no tener que calcularla: «Vence en 9 días, el 22 de diciembre de 2026». Uno renovado ya es
// historial y solo dice cuándo vencía.
export function textoEstadoEnLista(documento: Documento): string {
  if (documento.estado === 'RENOVADO') return textoVencimiento(documento)
  if (documento.estado === 'VIGENTE') return `Vigente hasta el ${formatearFecha(documento.vencimiento)}`
  return `${textoPlazo(documento.dias)}, el ${formatearFecha(documento.vencimiento)}`
}

// «Vence el 15 de enero de 2027» o, si ya pasó, «Venció el 25 de noviembre de 2026».
export function textoVencimiento(documento: Pick<Documento, 'vencimiento' | 'dias'>): string {
  return `${documento.dias < 0 ? 'Venció' : 'Vence'} el ${formatearFecha(documento.vencimiento)}`
}
