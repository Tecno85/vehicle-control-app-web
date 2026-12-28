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
// Si la instalación falla, el navegador no siempre lo dice: pasado este tiempo, el aviso se quita.
const ESPERA_MAXIMA = 30_000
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
    // «Listo» solo reemplaza al aviso; si ya se cerró, no vuelve a salir para no mover el formulario.
    instalada = estadoInstalar() !== 'no'
    pendiente = null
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
    // Si se cerró con «Ahora no» mientras tanto, sigue cerrado.
    if (outcome === 'accepted' && creando) {
      setTimeout(dejarDeEsperar, ESPERA_MAXIMA)
      return
    }
  } catch {
    // El navegador no pudo abrir su ventana: el aviso se quita igual que si se cancela.
  }
  dejarDeEsperar()
}

// El navegador puede volver a permitir instalar enseguida; el aviso no sale otra vez hasta recargar.
function dejarDeEsperar() {
  if (instalada) return
  creando = false
  descartado = true
  avisar()
}

export function ahoraNo() {
  creando = false
  descartado = true
  try {
    localStorage.setItem(CLAVE_AHORA_NO, '1')
  } catch {
    // Queda descartado hasta recargar.
  }
  avisar()
}
