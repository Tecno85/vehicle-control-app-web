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
