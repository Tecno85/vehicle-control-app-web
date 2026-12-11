// Valores aprobados por Ivan para la sesión (evidencia de sesión 9, apartado 3).
export const DURACION_ACCESO_SEGUNDOS = 15 * 60;
export const DURACION_RENOVACION_MS = 7 * 24 * 60 * 60 * 1000;
export const LIMITE_TOTAL_MS = 30 * 24 * 60 * 60 * 1000;
export const INTENTOS_INGRESO_POR_MINUTO = 5;
// Tope para todos los correos juntos (decisión de Ivan del 10/12/2026, hallazgo MEDIUM-1 de la
// auditoría de la sesión 25). Cada intento calcula un Argon2id, también con un correo que no
// existe; sin este tope, cambiar de correo en cada intento haría calcular sin límite.
export const INTENTOS_INGRESO_TOTALES_POR_MINUTO = 30;
// Tope para renovar y cerrar la sesión, entre todas las cuentas (decisión de Ivan del 10/12/2026,
// hallazgo LOW-1 de la segunda auditoría). Cualquier texto con la forma del token hace consultar
// la base; sin tope, un script la consultaría sin límite. El uso real es mucho menor: la web renueva
// al abrir o recargar la página y cada 15 minutos.
export const RENOVACIONES_Y_CIERRES_POR_MINUTO = 60;

// La misma forma del correo sirve para buscar la cuenta y para contar sus
// intentos de ingreso: «Katerin@…» y « katerin@… » son la misma cuenta.
export function normalizarCorreo(correo: unknown): string {
  return typeof correo === 'string' ? correo.trim().toLowerCase() : '';
}

// Aprobado por Ivan para la sesión 10 (paso 0): una cuenta desactivada deja de
// recibir datos en 1 minuto como máximo, aunque su token siga vigente.
export const MEMORIA_CUENTA_ACTIVA_MS = 60 * 1000;

// Margen de gracia de la renovación (decisión de Ivan del 7/12/2026, pendiente A5): si vuelve un
// token que se cambió hace menos de 10 segundos, core-service entrega otra vez el mismo token
// siguiente en lugar de cerrar el ingreso. Cubre la recarga doble, que en la prueba del 23/11/2026
// perdía la sesión entre 100 y 700 ms.
export const MARGEN_RENOVACION_MS = 10 * 1000;
