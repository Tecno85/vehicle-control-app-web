import type { Categoria } from '../../types/gasto.ts'
import { comoApiError } from '../vehiculos/useDatosRemotos.ts'

// El nombre de una categoría, con las reglas y los mensajes de core-service.
// core-service las vuelve a revisar y además rechaza un nombre repetido.
export const LARGO_NOMBRE_CATEGORIA = 40

// Con qué se abre la página de categorías: la dirección a la que vuelve «Volver».
export interface EstadoCategorias {
  volverA: string
}

export function validarNombreCategoria(nombre: string): string | undefined {
  const limpio = nombre.trim()
  if (!limpio) return 'Escribe el nombre de la categoría.'
  return limpio.length > LARGO_NOMBRE_CATEGORIA ? 'El nombre tiene hasta 40 caracteres.' : undefined
}

// El mensaje para mostrar debajo del campo del nombre, venga del nombre
// (repetido, vacío) o de otra causa (sin conexión, sesión vencida).
export function mensajeDelNombre(error: unknown): string {
  const apiError = comoApiError(error)
  return apiError.campos?.nombre ?? apiError.message
}

// Por nombre, como las ordena core-service, sin distinguir mayúsculas ni tildes.
export function ordenarCategorias(categorias: Categoria[]): Categoria[] {
  return [...categorias].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }))
}

// «la categoría «Seguros»», para los botones, los diálogos y los avisos.
export function nombreDeLaCategoria(categoria: Pick<Categoria, 'nombre'>): string {
  return `la categoría «${categoria.nombre}»`
}
