// Fechas y meses de los registros (ingresos y gastos), y la hora del saludo. Las
// fechas llegan como «2026-11-26», sin hora: se formatean en UTC para que la zona
// del navegador no cambie el día.

const fechaLarga = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const fechaConDia = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
const fechaConDiaYAno = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const diaDeLaSemana = new Intl.DateTimeFormat('es-CO', { weekday: 'long', timeZone: 'UTC' })
const mesLargo = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const mesSinAno = new Intl.DateTimeFormat('es-CO', { month: 'long', timeZone: 'UTC' })

// Valor del filtro que muestra todos los meses.
export const TODOS_LOS_MESES = 'todos'

function comoFecha(fecha: string): Date {
  const [ano, mes, dia = 1] = fecha.split('-').map(Number)
  return new Date(Date.UTC(ano, mes - 1, dia))
}

function conMayuscula(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

// Hoy en Colombia, como lo calcula core-service: «2026-11-27».
export function fechaHoy(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date())
}

// El saludo de «Mis vehículos» según la hora en Colombia (cortes que confirmó Ivan en la sesión 27).
export function saludoSegunHora(ahora = new Date()): string {
  const hora = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', hour: 'numeric', hourCycle: 'h23' }).format(ahora))
  if (hora >= 5 && hora < 12) return 'Buenos días'
  if (hora >= 12 && hora < 19) return 'Buenas tardes'
  return 'Buenas noches'
}

// Una fecha AAAA-MM-DD que existe, como la exige core-service: «2027-02-30» no pasa.
export function esFechaValida(texto: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false
  const [ano, mes, dia] = texto.split('-').map(Number)
  const fecha = new Date(Date.UTC(ano, mes - 1, dia))
  return fecha.getUTCFullYear() === ano && fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia
}

// «2026-11» de «2026-11-26».
export function mesDe(fecha: string): string {
  return fecha.slice(0, 7)
}

export function mesActual(): string {
  return mesDe(fechaHoy())
}

export function esMes(texto: string | null): texto is string {
  return texto !== null && /^\d{4}-(0[1-9]|1[0-2])$/.test(texto)
}

// «26 de noviembre de 2026».
export function formatearFecha(fecha: string): string {
  return fechaLarga.format(comoFecha(fecha))
}

// «Jueves, 26 de noviembre»; con el año cuando la lista muestra todos los meses.
export function formatearFechaConDia(fecha: string, conAno: boolean): string {
  return conMayuscula((conAno ? fechaConDiaYAno : fechaConDia).format(comoFecha(fecha)))
}

// La fecha de un registro en su lista: «Jueves 26» cuando el filtro ya dice el mes, o completa, con el
// año, cuando se ven todos los meses (L1 y L2 de la maqueta del 25/12/2026, sesión 32).
export function fechaEnLista(fecha: string, todosLosMeses: boolean): string {
  if (todosLosMeses) return formatearFechaConDia(fecha, true)
  return `${conMayuscula(diaDeLaSemana.format(comoFecha(fecha)))} ${Number(fecha.slice(8))}`
}

// «noviembre de 2026»; con mayúscula al empezar una frase; sin el año, «noviembre».
export function nombreMes(mes: string, mayuscula = false, conAno = true): string {
  const nombre = (conAno ? mesLargo : mesSinAno).format(comoFecha(mes))
  return mayuscula ? conMayuscula(nombre) : nombre
}

// «Julio a diciembre de 2026» de «2026-2».
export function nombreSemestre(semestre: string): string {
  const [ano, numero] = semestre.split('-')
  return `${numero === '1' ? 'Enero a junio' : 'Julio a diciembre'} de ${ano}`
}

function sumarMeses(mes: string, cantidad: number): string {
  const fecha = comoFecha(mes)
  fecha.setUTCMonth(fecha.getUTCMonth() + cantidad)
  return fecha.toISOString().slice(0, 7)
}

// «2026-12» de «2027-01».
export function mesAnterior(mes: string): string {
  return sumarMeses(mes, -1)
}

// «2027-01» de «2026-12».
export function mesSiguiente(mes: string): string {
  return sumarMeses(mes, 1)
}

// «enero 2027», para un rótulo que debe caber en una línea.
export function nombreMesCorto(mes: string, mayuscula = false): string {
  return `${nombreMes(mes, mayuscula, false)} ${mes.slice(0, 4)}`
}

// El mes que muestra una lista: el de la dirección (?mes=) si está bien escrito,
// «todos», o si no, el mes actual.
export function mesDelFiltro(pedido: string | null): string {
  return pedido === TODOS_LOS_MESES || esMes(pedido) ? pedido : mesActual()
}

// Las opciones del filtro: el mes actual, el que está elegido y los meses con
// registros, del más reciente al más antiguo.
export function mesesDelFiltro(fechas: string[], elegido: string): string[] {
  const elegidos = elegido === TODOS_LOS_MESES ? [] : [elegido]
  return [...new Set([mesActual(), ...elegidos, ...fechas.map(mesDe)])].sort().reverse()
}
