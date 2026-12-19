import { useCallback, useState } from 'react'
import { listarCategorias } from '../../api/gastos.api.ts'
import type { Categoria } from '../../types/gasto.ts'
import { useDatosRemotos } from '../../utils/useDatosRemotos.ts'
import { useAcceso } from '../auth/acceso-context.ts'

// Las categorías para el formulario de un gasto. `actualizar` las pide otra vez sin tocar la carga de
// la página: si falla, sigue la lista anterior, y el formulario no desaparece con lo escrito
// (hallazgo B-01 de la revisión del 19/12/2026).
export function useCategorias() {
  const { conSesion } = useAcceso()
  const carga = useDatosRemotos(listarCategorias)
  const [recientes, setRecientes] = useState<Categoria[] | null>(null)

  const actualizar = useCallback(() => {
    conSesion(listarCategorias).then(setRecientes, () => {
      // El formulario ya explica por qué no se guardó; con la lista anterior se puede elegir otra.
    })
  }, [conSesion])

  return { carga, categorias: recientes ?? carga.datos, actualizar }
}
