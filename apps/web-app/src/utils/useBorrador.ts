import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { useAcceso } from '../features/auth/acceso-context.ts'
import { esNoAutorizado } from '../features/auth/acceso-reglas.ts'

interface Borrador {
  ruta: string
  correo: string
  // Por qué se guardó: la sesión venció al guardar, o la persona salió a una página que regresa aquí.
  motivo: 'sesion' | 'salida'
  // Solo los campos que la persona cambió. Los demás se toman otra vez de core-service, para no
  // devolverlos a un valor anterior si cambiaron mientras tanto.
  cambios: Record<string, unknown>
}

// Si la sesión vence al guardar, la app pasa a la página de ingreso y el formulario desaparece con lo
// escrito (hallazgo M-04 de la revisión del 19/12/2026); lo mismo al ir a «Administrar» categorías
// desde el gasto (UX8). Se guarda aquí, solo en la memoria de la
// pestaña: nada queda en el equipo, y al recargar la página se pierde.
let borrador: Borrador | null = null

// Los valores de un formulario y los campos que la persona ya cambió. Empieza con lo que se conservó,
// si es de esta misma página y de la misma cuenta. `elegidos` son los campos que ya vienen escogidos
// por la persona, como el tipo al renovar un documento.
export function useBorrador<V extends object>(iniciales: () => V, elegidos: readonly (keyof V & string)[] = []) {
  const { titular } = useAcceso()
  const { pathname } = useLocation()
  const correo = titular?.correo
  const esDeAqui = borrador !== null && borrador.ruta === pathname && borrador.correo === correo
  const [cambios] = useState(() => (esDeAqui && borrador ? borrador.cambios : {}) as Partial<V>)
  // Si el formulario empezó con lo que se conservó al vencer la sesión, para avisarlo.
  const [recuperado] = useState(() => esDeAqui && borrador?.motivo === 'sesion')
  const [valores, setValores] = useState<V>(() => ({ ...iniciales(), ...cambios }))
  const [editados, setEditados] = useState<ReadonlySet<keyof V>>(
    () => new Set([...elegidos, ...(Object.keys(cambios) as (keyof V)[])]),
  )

  // Ya está en el formulario: no debe volver a aparecer en el siguiente registro.
  useEffect(() => {
    if (borrador?.ruta === pathname && borrador.correo === correo) borrador = null
  }, [pathname, correo])

  const conservar = useCallback(
    (motivo: Borrador['motivo']) => {
      if (!correo) return
      borrador = {
        ruta: pathname,
        correo,
        motivo,
        cambios: Object.fromEntries(Object.entries(valores).filter(([campo]) => editados.has(campo as keyof V))),
      }
    },
    [pathname, correo, valores, editados],
  )

  // Para llamarla cuando falla un envío. Solo conserva lo escrito si el motivo es la sesión: con otro
  // error, el formulario sigue en la pantalla.
  const conservarSiVencio = useCallback(
    (error: unknown) => {
      if (esNoAutorizado(error)) conservar('sesion')
    },
    [conservar],
  )

  // Para llamarla al salir a una página que regresa aquí, como «Administrar» categorías desde el gasto:
  // antes, al volver, el gasto a medio escribir estaba vacío (UX8 de la auditoría de UX/UI de la sesión 28).
  const conservarAlSalir = useCallback(() => conservar('salida'), [conservar])

  return { valores, setValores, editados, setEditados, conservarSiVencio, conservarAlSalir, recuperado }
}
