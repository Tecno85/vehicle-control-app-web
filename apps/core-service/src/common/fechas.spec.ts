import { leerMes } from './fechas.js';

describe('leerMes', () => {
  it('devuelve el primer día del mes y el primero del mes siguiente', () => {
    expect(leerMes('2026-11')).toEqual({ mes: '2026-11', desde: '2026-11-01', hasta: '2026-12-01' });
    expect(leerMes('2026-12')).toEqual({ mes: '2026-12', desde: '2026-12-01', hasta: '2027-01-01' });
    expect(leerMes('2026-09')).toEqual({ mes: '2026-09', desde: '2026-09-01', hasta: '2026-10-01' });
  });

  it.each(['2026-13', '2026-00', '2026-1', '26-11', '2026-11-01', '', ' 2026-11', undefined, ['2026-11'], 202611])(
    'devuelve null con %j',
    (texto) => {
      expect(leerMes(texto)).toBeNull();
    },
  );
});
