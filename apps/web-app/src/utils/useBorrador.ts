import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { useAcceso } from '../features/auth/acceso-context.ts'
import { esNoAutorizado } from '../features/auth/acceso-reglas.ts'

interface Borrador {
  ruta: string
  correo: string
  // Por qué se guardó: la sesión venció al guardar, o la persona salió de la página sin guardar.
  motivo: 'sesion' | 'salida'
  // Solo los campos que la persona cambió. Los demás se toman otra vez de core-service, para no
  // devolverlos a un valor anterior si cambiaron mientras tanto.
  cambios: Record<string, unknown>
}

// Si la sesión vence al guardar, la app pasa a la página de ingreso y el formulario desaparece con lo
// escrito (hallazgo M-04 de la revisión del 19/12/2026); lo mismo al salir sin guardar, por «Volver»,
// «Cancelar», «Administrar» categorías (UX8) o el gesto atrás del celular (R8 de la revisión
// independiente de la sesión 29). Se guarda aquí, solo en la memoria de la pestaña: nada queda en el
// equipo, y al recargar la página se pierde. Hay uno solo: salir de otro formulario lo reemplaza.
let borrador: Borrador | null = null

// Para la página de ingreso: si la sesión venció con algo escrito, lo dice (R4 de la sesión 29).
export function hayBorradorPorSesion() {
  return borrador?.motivo === 'sesion'
}

// Los valores de un formulario y los campos que la persona ya cambió. Empieza con lo que se conservó,
// si es de esta misma página y de la misma cuenta. `elegidos` son los campos que ya vienen escogidos
// por la persona, como el tipo al renovar un documento.
export function useBorrador<V extends object>(iniciales: () => V, elegidos: readonly (keyof V & string)[] = []) {
  const { titular } = useAcceso()
  const { pathname } = useLocation()
  const correo = titular?.correo
  const esDeAqui = borrador !== null && borrador.ruta === pathname && borrador.correo === correo
  const [cambios] = useState(() => (esDeAqui && borrador ? borrador.cambios : {}) as Partial<V>)
  // Si el formulario empezó con lo que se conservó, y por qué, para avisarlo.
  const [recuperado] = useState(() => (esDeAqui && borrador ? borrador.motivo : null))
  // Los valores sin nada de la persona: al salir, solo se conserva lo que es distinto.
  const [base] = useState(iniciales)
  const [valores, setValores] = useState<V>(() => ({ ...base, ...cambios }))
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

  // Mientras se guarda, el formulario desaparece porque se guardó (o porque venció la sesión, que ya
  // tiene su motivo): no se conserva.
  const guardando = useRef(false)
  const guardar = useCallback(async <T>(enviar: () => Promise<T>) => {
    guardando.current = true
    try {
      return await enviar()
    } catch (e) {
      guardando.current = false
      throw e
    }
  }, [])

  // Al desaparecer el formulario, conserva lo que la persona cambió. No cuenta lo que ya venía
  // escogido (el tipo al renovar) ni un campo que volvió a quedar como estaba.
  const alSalir = useRef(() => {})
  useEffect(() => {
    alSalir.current = () => {
      if (guardando.current) return
      if (borrador?.ruta === pathname && borrador.correo === correo) return
      const cambiados = [...editados].filter((campo) => !elegidos.includes(campo as keyof V & string) && valores[campo] !== base[campo])
      if (cambiados.length > 0) conservar('salida')
    }
  })
  useEffect(() => () => alSalir.current(), [])

  return { valores, setValores, editados, setEditados, conservarSiVencio, guardar, recuperado }
}
