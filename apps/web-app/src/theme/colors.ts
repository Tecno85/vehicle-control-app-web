// Colores del estilo «Bitácora de ruta» (sesión 14): tinta, papel y amarillo de ruta.
// El amarillo solo rellena: en modo claro, sobre el papel, da 1,6:1 y no sirve como texto ni
// como borde. Encima del amarillo siempre va la tinta oscura (9,8:1 en claro y 11,6:1 en oscuro).
// Los contrastes de cada color están en la sección 3 de la evidencia de sesión 14. En la sesión 23,
// el papel claro dejó el crema por un gris que sale de la tinta (decisión de Ivan del 8/12/2026);
// los contrastes nuevos están en esa evidencia.

export interface ColorSet {
  paper: string
  surface: string
  ink: string
  inkSecondary: string
  border: string
  // El borde de los campos, más visible que el de las tarjetas: llega a 3:1 sobre el papel.
  inputBorder: string
  route: string
  // El texto sobre el amarillo: la tinta oscura en los dos modos.
  onRoute: string
  success: string
  error: string
  info: string
  warning: string
  // Fondos suaves de los avisos. Cada color de aviso llega a 4,5:1 sobre el suyo. El informativo
  // es un gris que sale de la tinta, con el texto en tinta y el ícono gris: el azul quedaba fuera de
  // la paleta (sesión 17: gris azulado; sesión 28: neutro, cambio de identidad aprobado por Ivan).
  successSoft: string
  errorSoft: string
  infoSoft: string
  warningSoft: string
  // Fondos de las piezas, decorativos: la «bahía» de cada carro, las etiquetas y la vía oscura de
  // la pantalla para ingresar.
  bay: string
  chip: string
  road: string
}

export const lightColors: ColorSet = {
  paper: '#F1F2F4',
  surface: '#FFFFFF',
  ink: '#14181F',
  inkSecondary: '#5A5F6A',
  border: '#DDE0E5',
  inputBorder: '#7E838D',
  route: '#F2B705',
  onRoute: '#14181F',
  success: '#0E7A4A',
  error: '#B42318',
  info: '#1D4ED8',
  warning: '#B54708',
  successSoft: '#E3F1E8',
  errorSoft: '#FBE9E6',
  infoSoft: '#E6E7EA',
  warningSoft: '#FCEFDF',
  bay: '#E8EAEE',
  chip: '#E8EAEE',
  road: '#2B3039',
}

export const darkColors: ColorSet = {
  paper: '#0E1116',
  surface: '#171B22',
  ink: '#ECEBE6',
  inkSecondary: '#A8ADB8',
  border: '#2A2F38',
  inputBorder: '#6B7080',
  route: '#FFC94D',
  onRoute: '#14181F',
  success: '#3DDC97',
  error: '#FF8A80',
  info: '#8AA7FF',
  warning: '#FFB547',
  successSoft: '#132A21',
  errorSoft: '#2E1A1A',
  infoSoft: '#23272D',
  warningSoft: '#2B2113',
  bay: '#12161C',
  chip: '#222731',
  // Más clara que el fondo para que se distinga; con más luz, la línea amarilla perdería fuerza.
  road: '#636B78',
}
