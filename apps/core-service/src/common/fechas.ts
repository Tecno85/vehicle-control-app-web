import { HttpStatus } from '@nestjs/common';
import { errorApi } from './errores.js';

// Fechas de los registros (ingresos, gastos y documentos). «Hoy» y «este mes» son los de
// Bogotá, donde trabaja la titular, no los del servidor.

export function fechaHoy(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
}

export function mesActual(): string {
  return fechaHoy().slice(0, 7);
}

// La misma regla para ingresos (S03) y gastos (S04): la fecha no puede ser
// posterior a hoy. La base no la revisa, porque «hoy» cambia.
export function revisarFechaNoFutura(fecha: string): void {
  if (fecha > fechaHoy()) {
    const mensaje = 'La fecha no puede ser posterior a hoy.';
    throw errorApi(HttpStatus.UNPROCESSABLE_ENTITY, 'FECHA_FUTURA', mensaje, { fecha: mensaje });
  }
}

export interface RangoDelMes {
  mes: string;
  // Primer día del mes y primer día del mes siguiente: la fecha va de desde
  // (incluido) a hasta (sin incluir).
  desde: string;
  hasta: string;
}

// Lee un mes escrito como AAAA-MM (S06). Devuelve null si no tiene esa forma. El año 0000 no
// existe para PostgreSQL: con él, la consulta fallaba con un 503.
export function leerMes(texto: unknown): RangoDelMes | null {
  if (typeof texto !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(texto) || texto.startsWith('0000')) {
    return null;
  }
  const [ano, mes] = texto.split('-').map(Number);
  const siguiente = mes === 12 ? `${ano + 1}-01` : `${ano}-${String(mes + 1).padStart(2, '0')}`;
  return { mes: texto, desde: `${texto}-01`, hasta: `${siguiente}-01` };
}

// Días de una fecha AAAA-MM-DD a otra: negativo si la segunda es anterior. Se
// cuenta en UTC para que ningún cambio de hora mueva el resultado.
export function diasEntre(desde: string, hasta: string): number {
  return Math.round((Date.parse(`${hasta}T00:00:00Z`) - Date.parse(`${desde}T00:00:00Z`)) / 86_400_000);
}
