// Cifras como se escriben en Colombia, para cualquier parte de la app.

const pesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

const miles = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 })

// «$ 70.000», como se escriben los pesos en Colombia.
export function formatearPesos(valor: number): string {
  return pesos.format(valor)
}

// «70.000», para mostrar la cuota guardada dentro de su campo.
export function formatearMiles(valor: number): string {
  return miles.format(valor)
}

// «1 vehículo», «3 vehículos».
export function contar(cantidad: number, singular: string, plural: string): string {
  return `${cantidad} ${cantidad === 1 ? singular : plural}`
}

// Mayor valor de una columna integer de PostgreSQL, como la cuota o el valor de un ingreso o un gasto.
export const ENTERO_MAXIMO = 2_147_483_647

// Acepta «70000», «70.000» o «$ 70.000».
export function sinSeparadores(cifra: string): string {
  return cifra.replace(/[.\s$]/g, '')
}

export const MENSAJE_PUNTOS_MAL_PUESTOS = 'Escribe la cifra en pesos, como 70.000.'

// Los puntos van de mil en mil («70.000», «1.200.000») o no van. Uno en otro lugar, como en
// «70.5» o «6.0000», cambiaría la cifra sin avisar al quitarlos (hallazgo LOW-5 de la auditoría
// de la sesión 25, decisión de Ivan del 10/12/2026).
export function puntosMalPuestos(cifra: string): boolean {
  const sinMoneda = cifra.replace(/[\s$]/g, '')
  return sinMoneda.includes('.') && !/^-?\d{1,3}(\.\d{3})+$/.test(sinMoneda)
}

// La cifra escrita, con los puntos de miles («35000» → «35.000»), para mostrarla así al salir del
// campo; si todavía no es una cifra válida, queda como se escribió y su mensaje lo explica (UX4 de
// la auditoría de UX/UI de la sesión 28).
export function conPuntosDeMiles(cifra: string): string {
  const limpio = sinSeparadores(cifra)
  if (puntosMalPuestos(cifra) || !/^\d+$/.test(limpio) || Number(limpio) > ENTERO_MAXIMO) return cifra
  return formatearMiles(Number(limpio))
}
