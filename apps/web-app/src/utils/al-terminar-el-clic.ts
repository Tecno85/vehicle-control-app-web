// Espera a que se suelte el ratón antes de mostrar algo que cambia el alto de la página. Al salir de un
// campo, su error aparecía con el botón del ratón todavía presionado: lo que se estaba tocando se corría
// y el clic se perdía (sesión 29, 22/12/2026). Con el teclado o el dedo no hay nada que esperar.
let presionado = false

document.addEventListener('pointerdown', () => { presionado = true }, true)
for (const tipo of ['pointerup', 'pointercancel']) {
  document.addEventListener(tipo, () => { presionado = false }, true)
}

// Algunas listas nativas no avisan que se soltó el ratón: pasado este tiempo, se muestra igual.
const ESPERA_MAXIMA = 1000

export function alTerminarElClic(mostrar: () => void) {
  if (!presionado) {
    mostrar()
    return
  }
  const terminar = () => {
    clearTimeout(limite)
    document.removeEventListener('pointerup', soltar, true)
    document.removeEventListener('pointercancel', soltar, true)
    presionado = false
    mostrar()
  }
  // El clic llega justo después de soltar: se le deja pasar primero.
  const soltar = () => setTimeout(terminar)
  const limite = setTimeout(terminar, ESPERA_MAXIMA)
  document.addEventListener('pointerup', soltar, true)
  document.addEventListener('pointercancel', soltar, true)
}
