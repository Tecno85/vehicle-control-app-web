import { diasEntre, leerMes, semestresDe } from './fechas.js';

describe('leerMes', () => {
  it('devuelve el primer día del mes y el primero del mes siguiente', () => {
    expect(leerMes('2026-11')).toEqual({ mes: '2026-11', desde: '2026-11-01', hasta: '2026-12-01' });
    expect(leerMes('2026-12')).toEqual({ mes: '2026-12', desde: '2026-12-01', hasta: '2027-01-01' });
    expect(leerMes('2026-09')).toEqual({ mes: '2026-09', desde: '2026-09-01', hasta: '2026-10-01' });
  });

  it.each(['2026-13', '2026-00', '0000-01', '2026-1', '26-11', '2026-11-01', '', ' 2026-11', undefined, ['2026-11'], 202611])(
    'devuelve null con %j',
    (texto) => {
      expect(leerMes(texto)).toBeNull();
    },
  );
});

describe('diasEntre', () => {
  it('cuenta días completos, negativos hacia atrás, y cruza meses, años y febrero', () => {
    expect(diasEntre('2026-11-28', '2026-11-28')).toBe(0);
    expect(diasEntre('2026-11-28', '2026-12-13')).toBe(15);
    expect(diasEntre('2026-11-28', '2026-11-25')).toBe(-3);
    expect(diasEntre('2026-12-31', '2027-01-01')).toBe(1);
    expect(diasEntre('2028-02-28', '2028-03-01')).toBe(2);
  });
});

describe('semestresDe', () => {
  it('cambia el 1 de enero y el 1 de julio, y el anterior termina donde empieza el actual', () => {
    const segundo2026 = { semestre: '2026-2', desde: '2026-07-01', hasta: '2027-01-01' };
    const primero2026 = { semestre: '2026-1', desde: '2026-01-01', hasta: '2026-07-01' };
    expect(semestresDe('2026-12-31')).toEqual({ actual: segundo2026, anterior: primero2026 });
    expect(semestresDe('2026-07-01')).toEqual({ actual: segundo2026, anterior: primero2026 });
    expect(semestresDe('2026-06-30').actual).toEqual(primero2026);
    expect(semestresDe('2027-01-01')).toEqual({ actual: { semestre: '2027-1', desde: '2027-01-01', hasta: '2027-07-01' }, anterior: segundo2026 });
  });
});
