import { HttpException } from '@nestjs/common';
import { HasuraError } from '../hasura/hasura.errors.js';
import type { HasuraService } from '../hasura/hasura.service.js';
import { CategoriasService } from './categorias.service.js';
import { CATEGORIA_DE_LA_CUENTA } from './categorias.graphql.js';
import type { ActualizarGastoDto } from './dto/actualizar-gasto.dto.js';
import type { CrearGastoDto } from './dto/crear-gasto.dto.js';
import { ACTUALIZAR_GASTO, CREAR_GASTO, ELIMINAR_GASTO, GASTO_DE_LA_CUENTA, GASTOS_DEL_VEHICULO, VEHICULO_PARA_GASTO } from './gastos.graphql.js';
import { GastosService } from './gastos.service.js';

async function rechazo(promesa: Promise<unknown>) {
  const error: unknown = await promesa.catch((e: unknown) => e);
  expect(error).toBeInstanceOf(HttpException);
  return (error as HttpException).getResponse();
}

const COMBUSTIBLE = { id: 1, nombre: 'Combustible', activo: true };
const GUARDADO = {
  id: 5, vehiculo_id: 1, categoria_id: 3, fecha: '2026-11-20', valor: 120000, descripcion: 'Frenos', ingreso_id: null,
  categoria: { id: 3, nombre: 'Mantenimiento', activo: false }, vehiculo: { id: 1, placa: 'XYZ789', tipo: 'TAXI' as const, activo: true },
};

describe('gastos (S04 y S11)', () => {
  const request = vi.fn();
  const hasura = { request } as unknown as HasuraService;
  const service = new GastosService(hasura, new CategoriasService(hasura));
  const nuevo = (datos: Partial<CrearGastoDto>) => ({ fecha: '2026-11-20', valor: 85000, descripcion: 'Tanqueada', categoria_id: 1, ...datos }) as CrearGastoDto;
  const cambios = (datos: Partial<ActualizarGastoDto>) => datos as ActualizarGastoDto;
  // Responde cada consulta por su texto; lo que no está, como Hasura sin filas.
  const responder = (respuestas: Map<string, unknown>) =>
    request.mockImplementation((query: string, v: { gasto?: object; cambios?: object }) => {
      if (query === CREAR_GASTO) return Promise.resolve({ insert_gastos_one: { id: 9, ...v.gasto, categoria: COMBUSTIBLE } });
      if (query === ACTUALIZAR_GASTO) return Promise.resolve({ update_gastos: { returning: [{ ...GUARDADO, vehiculo: undefined, ...v.cambios }] } });
      return Promise.resolve(respuestas.get(query));
    });

  beforeEach(() => {
    request.mockReset();
  });

  it('registra con el vehículo de la ruta y la categoría revisada en la cuenta', async () => {
    responder(new Map<string, unknown>([
      [VEHICULO_PARA_GASTO, { vehiculos: [{ id: 1, activo: true }] }],
      [CATEGORIA_DE_LA_CUENTA, { categorias_gasto: [COMBUSTIBLE] }],
    ]));
    await expect(service.crear(1, nuevo({}), 7)).resolves.toMatchObject({ id: 9, categoria: COMBUSTIBLE });
    expect(request).toHaveBeenCalledWith(VEHICULO_PARA_GASTO, { id: 1, usuarioId: 7 });
    expect(request).toHaveBeenCalledWith(CATEGORIA_DE_LA_CUENTA, { id: 1, usuarioId: 7 });
    expect(request).toHaveBeenLastCalledWith(CREAR_GASTO, { gasto: { vehiculo_id: 1, categoria_id: 1, fecha: '2026-11-20', valor: 85000, descripcion: 'Tanqueada' } });
  });

  it.each([
    ['un vehículo de otra cuenta', { vehiculos: [] }, { categorias_gasto: [COMBUSTIBLE] }, {}, 'VEHICULO_NO_ENCONTRADO'],
    ['un vehículo desactivado', { vehiculos: [{ id: 1, activo: false }] }, { categorias_gasto: [COMBUSTIBLE] }, {}, 'VEHICULO_INACTIVO'],
    ['una fecha futura', { vehiculos: [{ id: 1, activo: true }] }, { categorias_gasto: [COMBUSTIBLE] }, { fecha: '2099-01-01' }, 'FECHA_FUTURA'],
    ['una categoría desactivada', { vehiculos: [{ id: 1, activo: true }] }, { categorias_gasto: [{ ...COMBUSTIBLE, activo: false }] }, {}, 'CATEGORIA_NO_VALIDA'],
    ['una categoría de otra cuenta', { vehiculos: [{ id: 1, activo: true }] }, { categorias_gasto: [] }, {}, 'CATEGORIA_NO_VALIDA'],
  ] as const)('rechaza %s antes de guardar', async (_, vehiculo, categoria, datos, codigo) => {
    responder(new Map<string, unknown>([[VEHICULO_PARA_GASTO, vehiculo], [CATEGORIA_DE_LA_CUENTA, categoria]]));
    await expect(rechazo(service.crear(1, nuevo(datos), 7))).resolves.toMatchObject({ codigo });
    expect(request).not.toHaveBeenCalledWith(CREAR_GASTO, expect.anything());
  });

  // La regla de la base (sesión 18): el vehículo se desactivó entre la lectura y la inserción.
  it('si el vehículo se desactiva mientras se guarda, responde 409 VEHICULO_INACTIVO', async () => {
    const respuestas = new Map<string, unknown>([
      [VEHICULO_PARA_GASTO, { vehiculos: [{ id: 1, activo: true }] }],
      [CATEGORIA_DE_LA_CUENTA, { categorias_gasto: [COMBUSTIBLE] }],
    ]);
    request.mockImplementation((query: string) => query === CREAR_GASTO
      ? Promise.reject(new HasuraError('GRAPHQL', 'Hasura rechazó la consulta (código: permission-error).', ['permission-error'], ['vehiculo_activo_al_registrar']))
      : Promise.resolve(respuestas.get(query)));
    await expect(rechazo(service.crear(1, nuevo({}), 7))).resolves.toMatchObject({ codigo: 'VEHICULO_INACTIVO' });
  });

  it('la lista de un vehículo de otra cuenta responde 404, no 503', async () => {
    request.mockResolvedValue({ vehiculos: [] });
    await expect(rechazo(service.listar(3, 7))).resolves.toMatchObject({ codigo: 'VEHICULO_NO_ENCONTRADO' });
    expect(request).toHaveBeenCalledWith(GASTOS_DEL_VEHICULO, { id: 3, usuarioId: 7 });
  });

  it('al editar conserva la categoría desactivada sin volver a revisarla', async () => {
    responder(new Map<string, unknown>([[GASTO_DE_LA_CUENTA, { gastos: [GUARDADO] }]]));
    await expect(service.actualizar(5, cambios({ valor: 125000, categoria_id: 3 }), 7)).resolves.toMatchObject({ valor: 125000, categoria_id: 3 });
    expect(request).not.toHaveBeenCalledWith(CATEGORIA_DE_LA_CUENTA, expect.anything());
    expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_GASTO, { id: 5, usuarioId: 7, cambios: { fecha: '2026-11-20', valor: 125000, descripcion: 'Frenos', categoria_id: 3 } });
  });

  it('al cambiar de categoría, la nueva debe estar activa y ser de la cuenta', async () => {
    responder(new Map<string, unknown>([[GASTO_DE_LA_CUENTA, { gastos: [GUARDADO] }], [CATEGORIA_DE_LA_CUENTA, { categorias_gasto: [] }]]));
    await expect(rechazo(service.actualizar(5, cambios({ categoria_id: 6 }), 7))).resolves.toMatchObject({ codigo: 'CATEGORIA_NO_VALIDA' });
    expect(request).not.toHaveBeenCalledWith(ACTUALIZAR_GASTO, expect.anything());
  });

  it('un gasto de otra cuenta o que no existe responde 404', async () => {
    request.mockResolvedValue({ gastos: [], delete_gastos: { affected_rows: 0 } });
    for (const llamada of [service.obtener(5, 7), service.actualizar(5, cambios({ valor: 1 }), 7), service.eliminar(5, 7)]) {
      await expect(rechazo(llamada)).resolves.toMatchObject({ codigo: 'GASTO_NO_ENCONTRADO' });
    }
    expect(request).toHaveBeenCalledWith(ELIMINAR_GASTO, { id: 5, usuarioId: 7 });
    for (const consulta of [GASTO_DE_LA_CUENTA, ACTUALIZAR_GASTO, ELIMINAR_GASTO]) expect(consulta).toContain('vehiculo: { usuario_id: { _eq: $usuarioId } }');
  });

  it('con un formato inesperado responde con un HasuraError (503)', async () => {
    request.mockResolvedValue({ otra: 'cosa' });
    await expect(service.listar(1, 7)).rejects.toBeInstanceOf(HasuraError);
    await expect(service.obtener(1, 7)).rejects.toBeInstanceOf(HasuraError);
    await expect(service.eliminar(1, 7)).rejects.toBeInstanceOf(HasuraError);
  });
});
