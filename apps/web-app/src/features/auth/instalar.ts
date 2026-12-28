// La oferta de instalar la app en el computador (Chrome y Edge). En Android no sale, porque allí el
// manifiesto pide un acceso directo que abre en el navegador (index.html). El navegador avisa con
// `beforeinstallprompt` cuando la app se puede instalar, a veces antes de que aparezca la página de
// ingreso; por eso se escucha desde que carga este archivo. Safari y Firefox no
// tienen ese aviso, así que allí no se ofrece (el iPhone queda para más adelante, decisión de Ivan).
// Es la de la sesión 27, que volvió en la 34.

// No está en los tipos de TypeScript: solo lo tienen los navegadores basados en Chromium.
interface EventoInstalar extends Event {
  prompt(): Promise<void>
}

// Si la persona toca «Ahora no», no se le vuelve a ofrecer en ese navegador. Si el navegador no deja
// guardar datos, solo se recuerda hasta recargar la página.
const CLAVE_AHORA_NO = 'instalar-ahora-no'
let descartado = leerDescartado()

function leerDescartado() {
  try {
    return localStorage.getItem(CLAVE_AHORA_NO) !== null
  } catch {
    return false
  }
}

let pendiente: EventoInstalar | null = null
const oyentes = new Set<() => void>()
const avisar = () => oyentes.forEach((oyente) => oyente())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (evento) => {
    // Se guarda para abrir la ventana del navegador cuando la persona toque «Instalar».
    evento.preventDefault()
    pendiente = evento as EventoInstalar
    avisar()
  })
  window.addEventListener('appinstalled', () => {
    pendiente = null
    avisar()
  })
}

export function suscribirInstalar(oyente: () => void) {
  oyentes.add(oyente)
  return () => oyentes.delete(oyente)
}

export function sePuedeInstalar() {
  return pendiente !== null && !descartado
}

// Abre la ventana de instalar del navegador. El aviso del navegador sirve una sola vez.
export async function instalar() {
  const evento = pendiente
  if (!evento) return
  pendiente = null
  avisar()
  await evento.prompt()
}

export function ahoraNo() {
  descartado = true
  try {
    localStorage.setItem(CLAVE_AHORA_NO, '1')
  } catch {
    // Queda descartado hasta recargar.
  }
  avisar()
}
