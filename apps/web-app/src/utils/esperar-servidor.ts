import { esSinRespuesta } from '../api/api-client.ts'

// Si core-service está dormido, la primera petición puede fallar con un 502 o tardar varios segundos.
// En lugar de rendirse, la consulta se repite sola (D1 y D2 de la maqueta del 25/12/2026, sesión 32).
// Solo sirve para consultar y para comprobar la sesión: guardar nunca se repite solo.
export const PAUSA_MS = 2_000
export const ESPERA_MAXIMA_MS = 30_000
// Desde cuándo se explica la demora: antes, el aviso saldría en cargas normales.
export const AVISO_DEMORA_MS = 3_000

interface Opciones {
  alTardar: () => void
  // Deja de insistir si la página que pidió los datos ya no está.
  sigueVigente?: () => boolean
}

export async function esperarServidor<T>(consultar: () => Promise<T>, { alTardar, sigueVigente = () => true }: Opciones): Promise<T> {
  const limite = Date.now() + ESPERA_MAXIMA_MS
  const aviso = setTimeout(alTardar, AVISO_DEMORA_MS)
  try {
    for (;;) {
      try {
        return await consultar()
      } catch (error) {
        // Sin internet no hay nada que esperar del servidor: se avisa de una vez.
        const sinInternet = navigator.onLine === false
        if (!esSinRespuesta(error) || sinInternet || !sigueVigente() || Date.now() + PAUSA_MS > limite) throw error
        await new Promise((seguir) => setTimeout(seguir, PAUSA_MS))
        if (!sigueVigente()) throw error
      }
    }
  } finally {
    clearTimeout(aviso)
  }
}
