import { HttpException } from '@nestjs/common';
import type { HasuraService } from '../hasura/hasura.service.js';
import type { ActualizarIngresoDto } from './dto/actualizar-ingreso.dto.js';
import type { CrearIngresoDto } from './dto/crear-ingreso.dto.js';
import { ACTUALIZAR_INGRESO, AHORRO_DEL_DIA, CREAR_INGRESO, ELIMINAR_INGRESO, INGRESO_DE_LA_CUENTA, VEHICULO_PARA_INGRESO } from './ingresos.graphql.js';
import { HasuraError } from '../hasura/hasura.errors.js';
import { IngresosService } from './ingresos.service.js';

const TAXI = { id: 1, activo: true, tipo: 'TAXI' as const, habilitado_indrive: false, cuota_diaria: 60000 };
// Una cuenta sin la categoría del ahorro: no se crea ninguno.
const SIN_AHORRO = { categorias_gasto: [], gastos: [] };
const INDRIVE = { id: 2, activo: true, tipo: 'PARTICULAR' as const, habilitado_indrive: true, cuota_diaria: null };

async function rechazo(promesa: Promise<unknown>) {
  const error: unknown = await promesa.catch((e: unknown) => e);
  expect(error).toBeInstanceOf(HttpException);
  return (error as HttpException).getResponse();
}

describe('ingresos', () => {
  const request = vi.fn();
  const service = new IngresosService({ request } as unknown as HasuraService);
  const dto = (datos: Partial<CrearIngresoDto>) => datos as CrearIngresoDto;

  // Con llaves: Vitest ejecuta como limpieza la función que devuelva beforeEach, y
  // mockReset devuelve el mismo simulador.
  beforeEach(() => {
    request.mockReset();
  });

  it('toma del taxi el tipo y la cuota de referencia; nunca los acepta del navegador', async () => {
    request.mockImplementation((query: string) => query === VEHICULO_PARA_INGRESO
      ? Promise.resolve({ vehiculos: [TAXI] })
      : query === AHORRO_DEL_DIA ? Promise.resolve(SIN_AHORRO) : Promise.resolve({ insert_ingresos_one: { id: 1, vehiculo_id: 1, tipo: 'TAXI', fecha: '2026-11-25', valor: 60000, cuota_referencia: 60000, motivo: null, nota: null } }));

    await expect(service.crear(1, dto({ fecha: '2026-11-25', valor: 60000 }), 7)).resolves.toMatchObject({ tipo: 'TAXI', cuota_referencia: 60000 });
    expect(request).toHaveBeenLastCalledWith(CREAR_INGRESO, { ingreso: {
      vehiculo_id: 1, tipo: 'TAXI', fecha: '2026-11-25', valor: 60000,
      cuota_referencia: 60000, motivo: null, nota: null,
    } });
  });

  it.each([
    ['taxi con valor distinto y sin motivo', TAXI, { fecha: '2026-11-25', valor: 0 }, 'MOTIVO_REQUERIDO'],
    ['particular sin inDrive', { ...INDRIVE, habilitado_indrive: false }, { fecha: '2026-11-25', valor: 50000 }, 'VEHICULO_SIN_INDRIVE'],
    ['vehículo desactivado', { ...TAXI, activo: false }, { fecha: '2026-11-25', valor: 60000 }, 'VEHICULO_INACTIVO'],
    ['fecha futura', TAXI, { fecha: '2099-01-01', valor: 60000 }, 'FECHA_FUTURA'],
  ] as const)('rechaza %s antes de guardar', async (_, vehiculo, datos, codigo) => {
    request.mockResolvedValue({ vehiculos: [vehiculo] });
    await expect(rechazo(service.crear(vehiculo.id, dto(datos), 7))).resolves.toMatchObject({ codigo });
    expect(request).toHaveBeenCalledTimes(1);
  });

  // Las reglas de la base (sesión 18): el vehículo cambió entre la lectura y la inserción.
  it.each([
    ['se desactiva', 'vehiculo_activo_al_registrar', 'VEHICULO_INACTIVO'],
    ['cambia de tipo', 'ingreso_segun_tipo_de_vehiculo', 'VEHICULO_CAMBIO'],
  ])('si el vehículo %s mientras se guarda, responde 409', async (_, restriccion, codigo) => {
    request.mockImplementation((query: string) => query === VEHICULO_PARA_INGRESO
      ? Promise.resolve({ vehiculos: [TAXI] })
      : query === AHORRO_DEL_DIA ? Promise.resolve(SIN_AHORRO) : Promise.reject(new HasuraError('GRAPHQL', 'Hasura rechazó la consulta (código: permission-error).', ['permission-error'], [restriccion])));
    await expect(rechazo(service.crear(1, dto({ fecha: '2026-11-25', valor: 60000 }), 7))).resolves.toMatchObject({ codigo });
  });

  it('la lista de un vehículo de otra cuenta responde 404, no 503 (problema corregido en la sesión 15)', async () => {
    request.mockResolvedValue({ vehiculos: [] });
    await expect(rechazo(service.listar(3, 7))).resolves.toMatchObject({ codigo: 'VEHICULO_NO_ENCONTRADO' });
  });

  it('crea inDrive sin cuota y permite una nota', async () => {
    request.mockImplementation((query: string) => query === VEHICULO_PARA_INGRESO
      ? Promise.resolve({ vehiculos: [INDRIVE] })
      : Promise.resolve({ insert_ingresos_one: { id: 2, vehiculo_id: 2, tipo: 'INDRIVE', fecha: '2026-11-25', valor: 45000, cuota_referencia: null, motivo: null, nota: 'Turno completo' } }));
    await service.crear(2, dto({ fecha: '2026-11-25', valor: 45000, nota: 'Turno completo' }), 7);
    expect(request).toHaveBeenLastCalledWith(CREAR_INGRESO, { ingreso: expect.objectContaining({ tipo: 'INDRIVE', cuota_referencia: null, nota: 'Turno completo' }) });
  });

  // Las reglas completas están en vehiculos.e2e-spec.ts; aquí, lo que se le pide a Hasura.
  it('guarda el ahorro para la prima dentro del ingreso, para que se guarden los dos o ninguno', async () => {
    request.mockImplementation((query: string, v: { ingreso?: object }) => Promise.resolve(
      query === VEHICULO_PARA_INGRESO ? { vehiculos: [TAXI] }
        : query === AHORRO_DEL_DIA ? { categorias_gasto: [{ id: 5 }], gastos: [] } : { insert_ingresos_one: { id: 1, ...v.ingreso, gastos: undefined } }));
    await expect(service.crear(1, dto({ fecha: '2026-11-25', valor: 60000 }), 7)).resolves.toMatchObject({ valor: 60000, ahorro_prima: 5000 });
    expect(request).toHaveBeenCalledWith(AHORRO_DEL_DIA, { vehiculoId: 1, usuarioId: 7, fecha: '2026-11-25' });
    expect(request).toHaveBeenLastCalledWith(CREAR_INGRESO, { ingreso: expect.objectContaining({ valor: 60000, gastos: { data: [
      { vehiculo_id: 1, categoria_id: 5, fecha: '2026-11-25', valor: 5000, descripcion: 'Ahorro para la prima del conductor' },
    ] } }) });
  });

  describe('un ingreso guardado (S10)', () => {
    const GUARDADO = {
      id: 5, vehiculo_id: 1, tipo: 'TAXI' as const, fecha: '2026-11-20', valor: 40000, cuota_referencia: 50000,
      motivo: 'Reparación', nota: 'Pagó el lunes', vehiculo: { id: 1, placa: 'XYZ789', tipo: 'TAXI' as const, activo: false },
    };
    const DE_HASURA = { ...GUARDADO, creado_en: '2026-11-20T23:00:00+00:00', gastos: [] };
    const cambios = (datos: Partial<Record<keyof ActualizarIngresoDto, unknown>>) => datos as ActualizarIngresoDto;
    // Hasura devuelve lo que se le pidió guardar.
    const conGuardado = () => request.mockImplementation((query: string, v: { cambios?: object }) => query === INGRESO_DE_LA_CUENTA
      ? Promise.resolve({ ingresos: [DE_HASURA] })
      : Promise.resolve({ update_ingresos: { returning: [{ ...GUARDADO, vehiculo: undefined, ...v.cambios }] } }));

    it('lee el ingreso con su vehículo, filtrando por la cuenta', async () => {
      request.mockResolvedValue({ ingresos: [DE_HASURA] });
      await expect(service.obtener(5, 7)).resolves.toEqual({ ...GUARDADO, ahorro_prima: null });
      expect(request).toHaveBeenCalledWith(INGRESO_DE_LA_CUENTA, { id: 5, usuarioId: 7 });
    });

    it('un ingreso de otra cuenta o que no existe responde 404', async () => {
      request.mockResolvedValue({ ingresos: [] });
      await expect(rechazo(service.obtener(5, 7))).resolves.toMatchObject({ codigo: 'INGRESO_NO_ENCONTRADO' });
      await expect(rechazo(service.actualizar(5, cambios({ valor: 50000 }), 7))).resolves.toMatchObject({ codigo: 'INGRESO_NO_ENCONTRADO' });
      expect(request).not.toHaveBeenCalledWith(ACTUALIZAR_INGRESO, expect.anything());
    });

    it('edita aunque el vehículo esté desactivado, y conserva el tipo y la cuota de referencia', async () => {
      conGuardado();
      await expect(service.actualizar(5, cambios({ valor: 45000 }), 7)).resolves.toMatchObject({ valor: 45000, tipo: 'TAXI', cuota_referencia: 50000 });
      expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_INGRESO, {
        id: 5, usuarioId: 7, cambios: { fecha: '2026-11-20', valor: 45000, motivo: 'Reparación', nota: 'Pagó el lunes' },
        fecha: '2026-11-20', quitarAhorro: false, ahorro: [],
      });
    });

    it('compara con la cuota de referencia guardada, no con la cuota actual del taxi', async () => {
      conGuardado();
      await service.actualizar(5, cambios({ valor: 50000, motivo: '' }), 7);
      expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_INGRESO, expect.objectContaining({ cambios: expect.objectContaining({ valor: 50000, motivo: null }) }));
    });

    it('un motivo o una nota vacíos o en null se borran', async () => {
      conGuardado();
      await service.actualizar(5, cambios({ valor: 50000, motivo: null, nota: '' }), 7);
      expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_INGRESO, expect.objectContaining({ cambios: expect.objectContaining({ motivo: null, nota: null }) }));
    });

    it.each([
      ['quitar el motivo con un valor distinto de la cuota', { motivo: '' }, 'MOTIVO_REQUERIDO'],
      ['cambiar el valor sin motivo', { valor: 0, motivo: null }, 'MOTIVO_REQUERIDO'],
      ['una fecha futura', { fecha: '2099-01-01' }, 'FECHA_FUTURA'],
    ] as const)('rechaza %s antes de guardar', async (_, datos, codigo) => {
      conGuardado();
      await expect(rechazo(service.actualizar(5, cambios(datos), 7))).resolves.toMatchObject({ codigo });
      expect(request).not.toHaveBeenCalledWith(ACTUALIZAR_INGRESO, expect.anything());
    });

    it('mover el ingreso a una fecha con otro ingreso responde 409 INGRESO_DUPLICADO', async () => {
      request.mockImplementation((query: string) => query === INGRESO_DE_LA_CUENTA
        ? Promise.resolve({ ingresos: [DE_HASURA] })
        : Promise.reject(new HasuraError('GRAPHQL', 'Hasura rechazó la consulta.', ['constraint-violation'], ['ingresos_vehiculo_id_fecha_key'])));
      await expect(rechazo(service.actualizar(5, cambios({ fecha: '2026-11-19' }), 7))).resolves.toMatchObject({ codigo: 'INGRESO_DUPLICADO' });
    });

    it.each([
      ['se eliminó', 'gastos_ingreso_id_fkey', 'INGRESO_NO_ENCONTRADO'],
      ['ya recibió su ahorro', 'gastos_ingreso_id_key', 'INGRESO_CAMBIO'],
    ])('si el ingreso %s en otra pestaña mientras se guardaba con su ahorro, responde con un mensaje claro', async (_, restriccion, codigo) => {
      request.mockImplementation((query: string) => {
        if (query === INGRESO_DE_LA_CUENTA) return Promise.resolve({ ingresos: [{ ...DE_HASURA, valor: 0, vehiculo: { ...GUARDADO.vehiculo, activo: true } }] });
        if (query === AHORRO_DEL_DIA) return Promise.resolve({ categorias_gasto: [{ id: 5 }], gastos: [] });
        return Promise.reject(new HasuraError('GRAPHQL', 'Hasura rechazó la consulta.', ['constraint-violation'], [restriccion]));
      });
      await expect(rechazo(service.actualizar(5, cambios({ valor: 50000 }), 7))).resolves.toMatchObject({ codigo });
      expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_INGRESO, expect.objectContaining({ ahorro: [expect.objectContaining({ ingreso_id: 5, valor: 5000 })] }));
    });

    it('si se eliminó entre la lectura y el cambio, responde 404', async () => {
      request.mockImplementation((query: string) => Promise.resolve(query === INGRESO_DE_LA_CUENTA ? { ingresos: [DE_HASURA] } : { update_ingresos: { returning: [] } }));
      await expect(rechazo(service.actualizar(5, cambios({ nota: 'Otra' }), 7))).resolves.toMatchObject({ codigo: 'INGRESO_NO_ENCONTRADO' });
    });

    it('elimina filtrando por la cuenta; si no borró nada, responde 404', async () => {
      request.mockResolvedValueOnce({ delete_ingresos: { affected_rows: 1 } });
      await expect(service.eliminar(5, 7)).resolves.toBeUndefined();
      expect(request).toHaveBeenCalledWith(ELIMINAR_INGRESO, { id: 5, usuarioId: 7 });
      request.mockResolvedValueOnce({ delete_ingresos: { affected_rows: 0 } });
      await expect(rechazo(service.eliminar(5, 7))).resolves.toMatchObject({ codigo: 'INGRESO_NO_ENCONTRADO' });
    });
  });
});
