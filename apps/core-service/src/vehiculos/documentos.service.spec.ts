import { HttpException } from '@nestjs/common';
import { HasuraError } from '../hasura/hasura.errors.js';
import type { HasuraService } from '../hasura/hasura.service.js';
import type { ActualizarDocumentoDto } from './dto/actualizar-documento.dto.js';
import type { CrearDocumentoDto } from './dto/crear-documento.dto.js';
import {
  ACTUALIZAR_DOCUMENTO, CREAR_DOCUMENTO, DOCUMENTO_DE_LA_CUENTA, DOCUMENTOS_DE_LA_FLOTA, DOCUMENTOS_DEL_VEHICULO,
  ELIMINAR_DOCUMENTO, VEHICULO_PARA_DOCUMENTO,
} from './documentos.graphql.js';
import { DocumentosService, estadoDelDocumento } from './documentos.service.js';

async function rechazo(promesa: Promise<unknown>) {
  const error: unknown = await promesa.catch((e: unknown) => e);
  expect(error).toBeInstanceOf(HttpException);
  return (error as HttpException).getResponse();
}

// Las pruebas fijan «hoy» en Bogotá: el 28 de noviembre de 2026 a las 10 a. m.
// (15:00 en UTC), para que los bordes no dependan del día en que se corren.
const HOY = '2026-11-28';
const soat = (id: number, vencimiento: string, vehiculo_id = 1) => ({ id, vehiculo_id, tipo: 'SOAT' as const, nombre: `SOAT ${id}`, vencimiento });
const tecno = (id: number, vencimiento: string, vehiculo_id = 1) => ({ id, vehiculo_id, tipo: 'TECNOMECANICA' as const, nombre: `Tecnomecánica ${id}`, vencimiento });

describe('estado de un documento', () => {
  it.each([
    ['2026-11-27', 'VENCIDO', -1],
    ['2026-11-28', 'POR_VENCER', 0],
    ['2026-12-13', 'POR_VENCER', 15],
    ['2026-12-14', 'VIGENTE', 16],
  ] as const)('si vence el %s está %s, a %i días', (vencimiento, estado, dias) => {
    expect(estadoDelDocumento(soat(1, vencimiento), [], HOY)).toEqual({ estado, dias });
  });

  it('el anterior de su tipo queda RENOVADO aunque haya vencido; el de otro tipo no cuenta', () => {
    const viejo = soat(1, '2026-01-10');
    const nuevo = soat(2, '2027-01-10');
    const delVehiculo = [viejo, nuevo, tecno(3, '2027-06-01')];
    expect(estadoDelDocumento(viejo, delVehiculo, HOY)).toEqual({ estado: 'RENOVADO', dias: -322 });
    expect(estadoDelDocumento(nuevo, delVehiculo, HOY).estado).toBe('VIGENTE');
    expect(estadoDelDocumento(tecno(4, '2026-11-20'), delVehiculo, HOY).estado).toBe('RENOVADO');
  });

  it('si dos del mismo tipo vencen el mismo día, el último registrado es el actual', () => {
    const delVehiculo = [soat(1, '2027-01-10'), soat(2, '2027-01-10')];
    expect(estadoDelDocumento(delVehiculo[0], delVehiculo, HOY).estado).toBe('RENOVADO');
    expect(estadoDelDocumento(delVehiculo[1], delVehiculo, HOY).estado).toBe('VIGENTE');
  });
});

describe('documentos (S05, S06 y S12)', () => {
  const request = vi.fn();
  const service = new DocumentosService({ request } as unknown as HasuraService);
  const nuevo = (datos: Partial<CrearDocumentoDto>) => ({ tipo: 'SOAT', nombre: 'SOAT 2027', vencimiento: '2027-12-01', ...datos }) as CrearDocumentoDto;
  const cambios = (datos: Partial<ActualizarDocumentoDto>) => datos as ActualizarDocumentoDto;
  const GUARDADO = { ...tecno(5, '2026-12-05'), vehiculo: { id: 1, placa: 'XYZ789', tipo: 'TAXI' as const, activo: false, documentos: [tecno(5, '2026-12-05'), soat(6, '2027-01-15')] } };
  // Responde cada consulta por su texto; lo que no está, como Hasura sin filas.
  const responder = (respuestas: Map<string, unknown>) =>
    request.mockImplementation((query: string, v: { documento?: object; cambios?: object }) => {
      if (query === CREAR_DOCUMENTO) return Promise.resolve({ insert_documentos_one: { id: 9, ...v.documento } });
      if (query === ACTUALIZAR_DOCUMENTO) return Promise.resolve({ update_documentos: { returning: [{ ...tecno(5, '2026-12-05'), ...v.cambios }] } });
      return Promise.resolve(respuestas.get(query));
    });

  beforeEach(() => {
    request.mockReset();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-11-28T15:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('registra con el vehículo de la ruta y devuelve su estado; el anterior de su tipo no cambia el del nuevo', async () => {
    responder(new Map([[VEHICULO_PARA_DOCUMENTO, { vehiculos: [{ id: 1, activo: true, documentos: [soat(2, '2026-12-01')] }] }]]));
    await expect(service.crear(1, nuevo({}), 7)).resolves.toEqual({
      id: 9, vehiculo_id: 1, tipo: 'SOAT', nombre: 'SOAT 2027', vencimiento: '2027-12-01', estado: 'VIGENTE', dias: 368,
    });
    expect(request).toHaveBeenCalledWith(VEHICULO_PARA_DOCUMENTO, { id: 1, usuarioId: 7 });
    expect(request).toHaveBeenLastCalledWith(CREAR_DOCUMENTO, { documento: { vehiculo_id: 1, tipo: 'SOAT', nombre: 'SOAT 2027', vencimiento: '2027-12-01' } });
  });

  it('acepta un vencimiento ya pasado y lo devuelve VENCIDO', async () => {
    responder(new Map([[VEHICULO_PARA_DOCUMENTO, { vehiculos: [{ id: 1, activo: true, documentos: [] }] }]]));
    await expect(service.crear(1, nuevo({ vencimiento: '2026-10-01' }), 7)).resolves.toMatchObject({ estado: 'VENCIDO', dias: -58 });
  });

  it.each([
    ['un vehículo de otra cuenta', { vehiculos: [] }, 'VEHICULO_NO_ENCONTRADO'],
    ['un vehículo desactivado', { vehiculos: [{ id: 1, activo: false, documentos: [] }] }, 'VEHICULO_INACTIVO'],
  ] as const)('rechaza %s antes de guardar', async (_, vehiculo, codigo) => {
    responder(new Map([[VEHICULO_PARA_DOCUMENTO, vehiculo]]));
    await expect(rechazo(service.crear(1, nuevo({}), 7))).resolves.toMatchObject({ codigo });
    expect(request).not.toHaveBeenCalledWith(CREAR_DOCUMENTO, expect.anything());
  });

  // La regla de la base (sesión 18): el vehículo se desactivó entre la lectura y la inserción.
  it('si el vehículo se desactiva mientras se guarda, responde 409 VEHICULO_INACTIVO', async () => {
    request.mockImplementation((query: string) => query === CREAR_DOCUMENTO
      ? Promise.reject(new HasuraError('GRAPHQL', 'Hasura rechazó la consulta (código: permission-error).', ['permission-error'], ['vehiculo_activo_al_registrar']))
      : Promise.resolve({ vehiculos: [{ id: 1, activo: true, documentos: [] }] }));
    await expect(rechazo(service.crear(1, nuevo({}), 7))).resolves.toMatchObject({ codigo: 'VEHICULO_INACTIVO' });
  });

  it('lista los del vehículo con su estado, y el detalle toma el más reciente de cada tipo', async () => {
    responder(new Map([[DOCUMENTOS_DEL_VEHICULO, { vehiculos: [{ documentos: [soat(2, '2027-01-15'), tecno(3, '2026-12-05'), soat(1, '2026-01-15')] }] }]]));
    const lista = await service.listar(1, 7);
    expect(lista.map((d) => [d.id, d.estado])).toEqual([[2, 'VIGENTE'], [3, 'POR_VENCER'], [1, 'RENOVADO']]);
    await expect(service.actuales(1, 7)).resolves.toEqual({ SOAT: lista[0], TECNOMECANICA: lista[1] });
    expect(request).toHaveBeenCalledWith(DOCUMENTOS_DEL_VEHICULO, { id: 1, usuarioId: 7 });
  });

  it('el detalle de un vehículo sin documentos tiene los dos tipos en null', async () => {
    responder(new Map([[DOCUMENTOS_DEL_VEHICULO, { vehiculos: [{ documentos: [] }] }]]));
    await expect(service.actuales(1, 7)).resolves.toEqual({ SOAT: null, TECNOMECANICA: null });
  });

  it('la lista de un vehículo de otra cuenta responde 404', async () => {
    responder(new Map([[DOCUMENTOS_DEL_VEHICULO, { vehiculos: [] }]]));
    await expect(rechazo(service.listar(3, 7))).resolves.toMatchObject({ codigo: 'VEHICULO_NO_ENCONTRADO' });
  });

  it('obtiene uno con su vehículo, sin la lista de los demás', async () => {
    responder(new Map([[DOCUMENTO_DE_LA_CUENTA, { documentos: [GUARDADO] }]]));
    await expect(service.obtener(5, 7)).resolves.toEqual({
      ...tecno(5, '2026-12-05'), estado: 'POR_VENCER', dias: 7, vehiculo: { id: 1, placa: 'XYZ789', tipo: 'TAXI', activo: false },
    });
  });

  it('edita aunque el vehículo esté desactivado, y el estado sale con los datos nuevos', async () => {
    responder(new Map([[DOCUMENTO_DE_LA_CUENTA, { documentos: [GUARDADO] }]]));
    await expect(service.actualizar(5, cambios({ vencimiento: '2027-12-05' }), 7)).resolves.toMatchObject({ vencimiento: '2027-12-05', estado: 'VIGENTE', dias: 372 });
    expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_DOCUMENTO, {
      id: 5, usuarioId: 7, cambios: { tipo: 'TECNOMECANICA', nombre: 'Tecnomecánica 5', vencimiento: '2027-12-05' },
    });
  });

  it('si al editar pasa a un tipo que ya tiene uno más reciente, queda RENOVADO', async () => {
    responder(new Map([[DOCUMENTO_DE_LA_CUENTA, { documentos: [GUARDADO] }]]));
    await expect(service.actualizar(5, cambios({ tipo: 'SOAT' }), 7)).resolves.toMatchObject({ tipo: 'SOAT', estado: 'RENOVADO' });
  });

  it('un documento de otra cuenta o que no existe responde 404', async () => {
    request.mockResolvedValue({ documentos: [], delete_documentos: { affected_rows: 0 } });
    for (const llamada of [service.obtener(5, 7), service.actualizar(5, cambios({ nombre: 'Otro' }), 7), service.eliminar(5, 7)]) {
      await expect(rechazo(llamada)).resolves.toMatchObject({ codigo: 'DOCUMENTO_NO_ENCONTRADO' });
    }
    expect(request).toHaveBeenCalledWith(ELIMINAR_DOCUMENTO, { id: 5, usuarioId: 7 });
    for (const consulta of [DOCUMENTO_DE_LA_CUENTA, ACTUALIZAR_DOCUMENTO, ELIMINAR_DOCUMENTO]) expect(consulta).toContain('vehiculo: { usuario_id: { _eq: $usuarioId } }');
  });

  it('si se eliminó entre la lectura y el cambio, editar responde 404', async () => {
    request.mockImplementation((query: string) =>
      Promise.resolve(query === ACTUALIZAR_DOCUMENTO ? { update_documentos: { returning: [] } } : { documentos: [GUARDADO] }));
    await expect(rechazo(service.actualizar(5, cambios({ nombre: 'Otro' }), 7))).resolves.toMatchObject({ codigo: 'DOCUMENTO_NO_ENCONTRADO' });
  });

  it('los vencimientos: el más reciente de cada tipo, vencido o dentro de 15 días, el más atrasado primero', async () => {
    responder(new Map([[DOCUMENTOS_DE_LA_FLOTA, { vehiculos: [
      { id: 1, placa: 'XYZ789', documentos: [soat(1, '2026-12-10'), tecno(2, '2026-12-14'), soat(3, '2025-12-10')] },
      { id: 2, placa: 'ABC123', documentos: [tecno(4, '2026-11-25', 2), soat(5, '2026-11-01', 2), soat(6, '2027-11-01', 2)] },
    ] }]]));
    const vencimientos = await service.vencimientos(7);
    expect(vencimientos.map((d) => [d.vehiculo.placa, d.tipo, d.estado, d.dias])).toEqual([
      ['ABC123', 'TECNOMECANICA', 'VENCIDO', -3],
      ['XYZ789', 'SOAT', 'POR_VENCER', 12],
    ]);
    expect(vencimientos[0]).toEqual({ ...tecno(4, '2026-11-25', 2), estado: 'VENCIDO', dias: -3, vehiculo: { id: 2, placa: 'ABC123' } });
    expect(request).toHaveBeenCalledWith(DOCUMENTOS_DE_LA_FLOTA, { usuarioId: 7 });
    expect(DOCUMENTOS_DE_LA_FLOTA).toContain('activo: { _eq: true }');
  });

  it('con un formato inesperado o una fecha que no es AAAA-MM-DD responde con un HasuraError (503)', async () => {
    request.mockResolvedValue({ otra: 'cosa' });
    for (const llamada of [service.listar(1, 7), service.obtener(1, 7), service.eliminar(1, 7), service.vencimientos(7)]) {
      await expect(llamada).rejects.toBeInstanceOf(HasuraError);
    }
    request.mockResolvedValue({ vehiculos: [{ documentos: [soat(1, '15/01/2027')] }] });
    await expect(service.listar(1, 7)).rejects.toBeInstanceOf(HasuraError);
  });
});
