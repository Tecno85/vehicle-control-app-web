// La oferta de instalar la app (Chrome, Edge y Samsung Internet, en Android y en el computador). El
// navegador avisa con `beforeinstallprompt` cuando la app se puede instalar, a veces antes de que
// aparezca la página de ingreso; por eso se escucha desde que carga este archivo. Safari y Firefox no
// tienen ese aviso, así que allí no se ofrece (el iPhone queda para más adelante, decisión de Ivan).
// Es la de la sesión 27, que volvió en la 34.

// No está en los tipos de TypeScript: solo lo tienen los navegadores basados en Chromium.
interface EventoInstalar extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>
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
let creando = false
let instalada = false
const oyentes = new Set<() => void>()
const avisar = () => oyentes.forEach((oyente) => oyente())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (evento) => {
    // Se guarda para abrir la ventana del navegador cuando la persona toque «Crear»; además, así
    // Chrome en Android no muestra su propia franja de instalar.
    evento.preventDefault()
    pendiente = evento as EventoInstalar
    avisar()
  })
  window.addEventListener('appinstalled', () => {
    pendiente = null
    instalada = true
    avisar()
  })
}

export function suscribirInstalar(oyente: () => void) {
  oyentes.add(oyente)
  return () => oyentes.delete(oyente)
}

// «creando» va desde que se toca «Crear» hasta que el navegador avisa que la app quedó instalada, que en
// Android tarda unos segundos. El aviso sigue en su sitio para no mover el formulario mientras se escribe.
export function estadoInstalar() {
  if (instalada) return 'instalada'
  if (creando) return 'creando'
  return pendiente !== null && !descartado ? 'disponible' : 'no'
}

// Abre la ventana de instalar del navegador. El aviso del navegador sirve una sola vez.
export async function instalar() {
  const evento = pendiente
  if (!evento) return
  pendiente = null
  creando = true
  avisar()
  try {
    const { outcome } = await evento.prompt()
    creando = outcome === 'accepted'
  } catch {
    creando = false
  }
  avisar()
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
