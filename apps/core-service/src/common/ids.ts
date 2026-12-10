import { HttpStatus } from '@nestjs/common';
import { errorApi } from './errores.js';

// Mayor valor de una columna integer de PostgreSQL: los id, la cuota y los valores de ingresos y
// gastos. Sin este límite, un número más grande pasaría la validación y la base lo rechazaría.
export const ENTERO_MAXIMO = 2_147_483_647;

// Convierte un id escrito como texto (en la URL o en el token) en número.
// Devuelve null si no es un entero entre 1 y ENTERO_MAXIMO, sin ceros a la izquierda.
export function leerId(texto: unknown): number | null {
  if (typeof texto !== 'string' || !/^[1-9]\d{0,9}$/.test(texto)) {
    return null;
  }
  const id = Number(texto);
  return id <= ENTERO_MAXIMO ? id : null;
}

// El id de una ruta, como /vehiculos/:id. Si no es válido, responde 400 con el mensaje dado.
export function idDeLaRuta(texto: string, mensaje: string): number {
  const id = leerId(texto);
  if (id === null) throw errorApi(HttpStatus.BAD_REQUEST, 'DATOS_INVALIDOS', mensaje);
  return id;
}
