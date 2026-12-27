import { HttpStatus, Injectable } from '@nestjs/common';
import { errorApi } from '../common/errores.js';
import { esRechazoPor, formatoInesperado } from '../hasura/hasura.errors.js';
import { HasuraService } from '../hasura/hasura.service.js';
import {
  ACTUALIZAR_CATEGORIA, CATEGORIA_DE_LA_CUENTA, CATEGORIAS_DE_LA_CUENTA, CREAR_CATEGORIA,
} from './categorias.graphql.js';
import type { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto.js';
import type { CrearCategoriaDto } from './dto/crear-categoria.dto.js';

export interface Categoria {
  id: number;
  nombre: string;
  activo: boolean;
  // La categoría del ahorro para la prima: se reconoce por esta marca, porque se puede renombrar.
  es_ahorro_prima: boolean;
}

// Índice único de la migración inicial: el nombre no se repite en la cuenta,
// sin distinguir mayúsculas.
const NOMBRE_UNICO = 'categorias_gasto_usuario_nombre_key';

// S09. Las categorías no se eliminan: una usada se desactiva para que los
// gastos anteriores la conserven, y se puede volver a activar.
@Injectable()
export class CategoriasService {
  constructor(private readonly hasura: HasuraService) {}

  async listar(cuentaId: number): Promise<Categoria[]> {
    const { categorias_gasto: categorias } = await this.hasura.request<{ categorias_gasto?: Categoria[] }>(
      CATEGORIAS_DE_LA_CUENTA, { usuarioId: cuentaId },
    );
    if (!Array.isArray(categorias)) throw formatoInesperado();
    return categorias;
  }

  // Para los gastos: la categoría de la cuenta con ese id, o null si no existe
  // o es de otra cuenta.
  async buscar(id: number, cuentaId: number): Promise<Categoria | null> {
    const { categorias_gasto: categorias } = await this.hasura.request<{ categorias_gasto?: Categoria[] }>(
      CATEGORIA_DE_LA_CUENTA, { id, usuarioId: cuentaId },
    );
    if (!Array.isArray(categorias)) throw formatoInesperado();
    return categorias[0] ?? null;
  }

  async crear(dto: CrearCategoriaDto, cuentaId: number): Promise<Categoria> {
    try {
      const { insert_categorias_gasto_one: creada } = await this.hasura.request<{ insert_categorias_gasto_one?: Categoria | null }>(
        CREAR_CATEGORIA, { categoria: { usuario_id: cuentaId, nombre: dto.nombre } },
      );
      if (!creada) throw formatoInesperado();
      return creada;
    } catch (error) {
      throw nombreRepetidoOError(error);
    }
  }

  async actualizar(id: number, dto: ActualizarCategoriaDto, cuentaId: number): Promise<Categoria> {
    if ((dto.nombre === undefined) === (dto.activo === undefined)) {
      throw errorApi(HttpStatus.BAD_REQUEST, 'DATOS_INVALIDOS', 'Envía el nombre nuevo o el estado de la categoría, uno a la vez.');
    }
    const cambios = dto.nombre === undefined ? { activo: dto.activo } : { nombre: dto.nombre };
    try {
      const { update_categorias_gasto: resultado } = await this.hasura.request<{ update_categorias_gasto?: { returning?: Categoria[] } | null }>(
        ACTUALIZAR_CATEGORIA, { id, usuarioId: cuentaId, cambios },
      );
      if (!resultado || !Array.isArray(resultado.returning)) throw formatoInesperado();
      if (!resultado.returning[0]) throw categoriaNoEncontrada();
      return resultado.returning[0];
    } catch (error) {
      throw nombreRepetidoOError(error);
    }
  }
}

function nombreRepetidoOError(error: unknown): unknown {
  if (esRechazoPor(error, NOMBRE_UNICO)) {
    const mensaje = 'Ya tienes una categoría con ese nombre.';
    return errorApi(HttpStatus.CONFLICT, 'CATEGORIA_REPETIDA', mensaje, { nombre: mensaje });
  }
  return error;
}

function categoriaNoEncontrada() {
  return errorApi(HttpStatus.NOT_FOUND, 'CATEGORIA_NO_ENCONTRADA', 'No encontramos esa categoría en tu cuenta.');
}
