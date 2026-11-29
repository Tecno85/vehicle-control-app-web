import { HttpException } from '@nestjs/common';
import { HasuraError } from '../hasura/hasura.errors.js';
import type { HasuraService } from '../hasura/hasura.service.js';
import { ACTUALIZAR_CATEGORIA, CATEGORIAS_DE_LA_CUENTA, CREAR_CATEGORIA } from './categorias.graphql.js';
import { CategoriasService } from './categorias.service.js';
import type { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto.js';

const repetido = () => new HasuraError('GRAPHQL', 'Hasura rechazó la consulta (código: constraint-violation).', ['constraint-violation'], ['categorias_gasto_usuario_nombre_key']);

async function rechazo(promesa: Promise<unknown>) {
  const error: unknown = await promesa.catch((e: unknown) => e);
  expect(error).toBeInstanceOf(HttpException);
  return { estado: (error as HttpException).getStatus(), cuerpo: (error as HttpException).getResponse() };
}

describe('categorías (S09)', () => {
  const request = vi.fn();
  const service = new CategoriasService({ request } as unknown as HasuraService);
  const cambios = (datos: Partial<ActualizarCategoriaDto>) => datos as ActualizarCategoriaDto;

  beforeEach(() => {
    request.mockReset();
  });

  it('lista las de la cuenta de la sesión', async () => {
    request.mockResolvedValue({ categorias_gasto: [{ id: 1, nombre: 'Combustible', activo: true }] });
    await expect(service.listar(7)).resolves.toEqual([{ id: 1, nombre: 'Combustible', activo: true }]);
    expect(request).toHaveBeenCalledWith(CATEGORIAS_DE_LA_CUENTA, { usuarioId: 7 });
    expect(CATEGORIAS_DE_LA_CUENTA).toContain('usuario_id: { _eq: $usuarioId }');
  });

  it('crea con la cuenta de la sesión y solo el nombre', async () => {
    request.mockResolvedValue({ insert_categorias_gasto_one: { id: 9, nombre: 'Seguros', activo: true } });
    await service.crear({ nombre: 'Seguros' }, 7);
    expect(request).toHaveBeenCalledWith(CREAR_CATEGORIA, { categoria: { usuario_id: 7, nombre: 'Seguros' } });
  });

  it('traduce el nombre repetido a 409 CATEGORIA_REPETIDA, al crear y al renombrar', async () => {
    request.mockRejectedValue(repetido());
    const esperado = { estado: 409, cuerpo: { codigo: 'CATEGORIA_REPETIDA', mensaje: 'Ya tienes una categoría con ese nombre.', campos: { nombre: 'Ya tienes una categoría con ese nombre.' } } };
    await expect(rechazo(service.crear({ nombre: 'combustible' }, 7))).resolves.toEqual(esperado);
    await expect(rechazo(service.actualizar(1, cambios({ nombre: 'Lavado' }), 7))).resolves.toEqual(esperado);
  });

  it('envía solo el cambio pedido, filtrado por la cuenta', async () => {
    request.mockResolvedValue({ update_categorias_gasto: { returning: [{ id: 1, nombre: 'Combustible', activo: false }] } });
    await service.actualizar(1, cambios({ activo: false }), 7);
    expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_CATEGORIA, { id: 1, usuarioId: 7, cambios: { activo: false } });
    await service.actualizar(1, cambios({ nombre: 'Gasolina' }), 7);
    expect(request).toHaveBeenLastCalledWith(ACTUALIZAR_CATEGORIA, { id: 1, usuarioId: 7, cambios: { nombre: 'Gasolina' } });
    expect(ACTUALIZAR_CATEGORIA).toContain('usuario_id: { _eq: $usuarioId }');
  });

  it.each([[{}], [{ nombre: 'Otra', activo: true }]])('con %j responde 400 sin consultar Hasura', async (datos) => {
    await expect(rechazo(service.actualizar(1, cambios(datos), 7))).resolves.toMatchObject({ estado: 400, cuerpo: { codigo: 'DATOS_INVALIDOS' } });
    expect(request).not.toHaveBeenCalled();
  });

  it('una categoría de otra cuenta o inexistente responde 404', async () => {
    request.mockResolvedValue({ update_categorias_gasto: { returning: [] } });
    await expect(rechazo(service.actualizar(1, cambios({ activo: true }), 7))).resolves.toMatchObject({ estado: 404, cuerpo: { codigo: 'CATEGORIA_NO_ENCONTRADA' } });
  });

  it('con un formato inesperado responde con un HasuraError (503)', async () => {
    request.mockResolvedValue({ otra: 'cosa' });
    await expect(service.listar(7)).rejects.toBeInstanceOf(HasuraError);
    await expect(service.buscar(1, 7)).rejects.toBeInstanceOf(HasuraError);
    await expect(service.actualizar(1, cambios({ activo: false }), 7)).rejects.toBeInstanceOf(HasuraError);
  });
});
