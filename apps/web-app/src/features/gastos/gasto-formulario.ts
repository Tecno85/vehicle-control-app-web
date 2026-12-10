import type { Categoria, DatosGasto, Gasto } from '../../types/gasto.ts'
import { esFechaValida, fechaHoy } from '../../utils/fechas.ts'
import { ordenarCategorias } from './categoria-formulario.ts'
import {
  ENTERO_MAXIMO,
  formatearMiles,
  MENSAJE_PUNTOS_MAL_PUESTOS,
  puntosMalPuestos,
  sinSeparadores,
} from '../../utils/formato.ts'

// Estado del formulario de gasto y sus reglas. Son las mismas de core-service,
// con sus mensajes, para avisar antes de enviar; core-service las vuelve a
// revisar al recibir los datos.

export interface ValoresGasto {
  fecha: string
  // Texto tal como se escribe, por ejemplo «85.000».
  valor: string
  // El id de la categoría elegida, como texto; vacío mientras no se elige.
  categoria: string
  descripcion: string
}

export type CampoGasto = keyof ValoresGasto
export type ErroresGasto = Partial<Record<CampoGasto, string>>

// En el orden de la pantalla: el foco va al primero que tenga un error.
const ORDEN: CampoGasto[] = ['fecha', 'valor', 'categoria', 'descripcion']
export const LARGO_DESCRIPCION = 120

// core-service nombra la categoría categoria_id; el formulario, categoria.
const CAMPO_DEL_SERVIDOR: Record<string, CampoGasto> = {
  fecha: 'fecha',
  valor: 'valor',
  categoria_id: 'categoria',
  descripcion: 'descripcion',
}

export function valoresIniciales(gasto?: Gasto): ValoresGasto {
  if (!gasto) return { fecha: fechaHoy(), valor: '', categoria: '', descripcion: '' }
  return {
    fecha: gasto.fecha,
    valor: formatearMiles(gasto.valor),
    categoria: String(gasto.categoria_id),
    descripcion: gasto.descripcion,
  }
}

// Las categorías que se pueden elegir: las activas y, al editar, la del gasto
// aunque esté desactivada, para que pueda conservarla (S11).
export function categoriasParaElegir(categorias: Categoria[], gasto?: Gasto): Categoria[] {
  const activas = categorias.filter((categoria) => categoria.activo)
  const conservada = gasto && !gasto.categoria.activo && !activas.some((c) => c.id === gasto.categoria_id)
  return ordenarCategorias(conservada ? [...activas, gasto.categoria] : activas)
}

// Las de la cuenta más las que se crearon en el formulario, sin repetir ninguna.
export function unirCategorias(cargadas: Categoria[], creadas: Categoria[]): Categoria[] {
  return [...cargadas, ...creadas.filter((creada) => !cargadas.some((c) => c.id === creada.id))]
}

export function validarCampo(campo: CampoGasto, valores: ValoresGasto): string | undefined {
  switch (campo) {
    case 'fecha':
      if (!esFechaValida(valores.fecha)) return 'Escribe una fecha válida.'
      if (valores.fecha > fechaHoy()) return 'La fecha no puede ser posterior a hoy.'
      return undefined
    case 'valor': {
      const valor = sinSeparadores(valores.valor)
      if (!valor) return 'Escribe el valor del gasto.'
      if (puntosMalPuestos(valores.valor)) return MENSAJE_PUNTOS_MAL_PUESTOS
      if (/^-?0*$/.test(valor) || /^-\d+$/.test(valor)) return 'El valor debe ser mayor que cero.'
      if (!/^\d+$/.test(valor)) return 'Escribe el valor en pesos, sin decimales.'
      if (Number(valor) > ENTERO_MAXIMO) return 'El valor es demasiado alto.'
      return undefined
    }
    case 'categoria':
      return valores.categoria ? undefined : 'Elige una categoría.'
    case 'descripcion': {
      const descripcion = valores.descripcion.trim()
      if (!descripcion) return 'Escribe la descripción del gasto.'
      return descripcion.length > LARGO_DESCRIPCION ? 'La descripción tiene hasta 120 caracteres.' : undefined
    }
  }
}

export function validar(valores: ValoresGasto): ErroresGasto {
  const errores: ErroresGasto = {}
  for (const campo of ORDEN) {
    const mensaje = validarCampo(campo, valores)
    if (mensaje) errores[campo] = mensaje
  }
  return errores
}

export function primerCampoConError(errores: ErroresGasto): CampoGasto | undefined {
  return ORDEN.find((campo) => errores[campo])
}

// Separa los mensajes por campo de core-service: los de un campo del
// formulario van debajo de él; si queda alguno sin campo, se muestra el aviso general.
export function erroresDelServidor(campos: Record<string, string> | undefined): { errores: ErroresGasto; sinCampo: boolean } {
  const errores: ErroresGasto = {}
  let sinCampo = false
  for (const [nombre, mensaje] of Object.entries(campos ?? {})) {
    const campo = CAMPO_DEL_SERVIDOR[nombre]
    if (campo) errores[campo] = mensaje
    else sinCampo = true
  }
  return { errores, sinCampo }
}

// Solo se llama con datos válidos.
export function datosParaEnviar(valores: ValoresGasto): DatosGasto {
  return {
    fecha: valores.fecha,
    valor: Number(sinSeparadores(valores.valor)),
    categoria_id: Number(valores.categoria),
    descripcion: valores.descripcion.trim(),
  }
}
