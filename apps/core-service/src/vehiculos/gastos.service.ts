import { HttpStatus, Injectable } from '@nestjs/common';
import { errorApi, vehiculoNoEncontrado } from '../common/errores.js';
import { revisarFechaNoFutura } from '../common/fechas.js';
import { esRechazoPor, formatoInesperado } from '../hasura/hasura.errors.js';
import { HasuraService } from '../hasura/hasura.service.js';
import { CategoriasService, type Categoria } from './categorias.service.js';
import type { ActualizarGastoDto } from './dto/actualizar-gasto.dto.js';
import type { CrearGastoDto } from './dto/crear-gasto.dto.js';
import { VEHICULO_ACTIVO_AL_REGISTRAR } from './reglas-de-la-base.js';
import {
  ACTUALIZAR_GASTO, CREAR_GASTO, ELIMINAR_GASTO, GASTO_DE_LA_CUENTA, GASTOS_DEL_VEHICULO, VEHICULO_PARA_GASTO,
} from './gastos.graphql.js';

export interface Gasto {
  id: number; vehiculo_id: number; categoria_id: number; fecha: string; valor: number;
  descripcion: string; categoria: Categoria;
  // El ingreso que creó este gasto como ahorro para la prima, o null si se registró a mano.
  ingreso_id: number | null;
}
// Para la página de edición: el gasto con la placa y el estado de su vehículo.
export interface GastoConVehiculo extends Gasto {
  vehiculo: { id: number; placa: string; tipo: 'TAXI' | 'PARTICULAR'; activo: boolean };
}

// S04 (registrar) y S11 (editar y eliminar). Pueden registrarse varios gastos
// el mismo día, así que no hay regla de fecha repetida.
@Injectable()
export class GastosService {
  constructor(private readonly hasura: HasuraService, private readonly categorias: CategoriasService) {}

  async listar(vehiculoId: number, cuentaId: number): Promise<Gasto[]> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ gastos?: Gasto[] }> }>(GASTOS_DEL_VEHICULO, { id: vehiculoId, usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    if (!vehiculos[0]) throw vehiculoNoEncontrado();
    if (!Array.isArray(vehiculos[0].gastos)) throw formatoInesperado();
    return vehiculos[0].gastos;
  }

  async crear(vehiculoId: number, dto: CrearGastoDto, cuentaId: number): Promise<Gasto> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ id: number; activo: boolean }> }>(VEHICULO_PARA_GASTO, { id: vehiculoId, usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    if (!vehiculos[0]) throw vehiculoNoEncontrado();
    if (!vehiculos[0].activo) throw vehiculoInactivo();
    revisarFechaNoFutura(dto.fecha);
    await this.revisarCategoria(dto.categoria_id, cuentaId);
    const { insert_gastos_one: gasto } = await this.hasura.request<{ insert_gastos_one?: Gasto | null }>(CREAR_GASTO, { gasto: {
      vehiculo_id: vehiculoId, categoria_id: dto.categoria_id, fecha: dto.fecha, valor: dto.valor, descripcion: dto.descripcion,
    } }).catch((error: unknown) => {
      // El vehículo se desactivó mientras se guardaba el gasto.
      throw esRechazoPor(error, VEHICULO_ACTIVO_AL_REGISTRAR) ? vehiculoInactivo() : error;
    });
    if (!gasto) throw formatoInesperado();
    return gasto;
  }

  async obtener(id: number, cuentaId: number): Promise<GastoConVehiculo> {
    const { gastos } = await this.hasura.request<{ gastos?: GastoConVehiculo[] }>(GASTO_DE_LA_CUENTA, { id, usuarioId: cuentaId });
    if (!Array.isArray(gastos)) throw formatoInesperado();
    if (!gastos[0]) throw gastoNoEncontrado();
    return gastos[0];
  }

  // S11: se permite aunque el vehículo esté desactivado (decisión de Ivan del
  // 27/11/2026). El gasto puede conservar su categoría aunque ya esté
  // desactivada; si cambia de categoría, la nueva debe estar activa.
  async actualizar(id: number, dto: ActualizarGastoDto, cuentaId: number): Promise<Gasto> {
    const actual = await this.obtener(id, cuentaId);
    if (actual.ingreso_id !== null) throw gastoDeUnIngreso();
    const cambios = {
      fecha: dto.fecha ?? actual.fecha,
      valor: dto.valor ?? actual.valor,
      descripcion: dto.descripcion ?? actual.descripcion,
      categoria_id: dto.categoria_id ?? actual.categoria_id,
    };
    revisarFechaNoFutura(cambios.fecha);
    if (cambios.categoria_id !== actual.categoria_id) await this.revisarCategoria(cambios.categoria_id, cuentaId);
    const { update_gastos: resultado } = await this.hasura.request<{ update_gastos?: { returning?: Gasto[] } | null }>(ACTUALIZAR_GASTO, { id, usuarioId: cuentaId, cambios });
    if (!resultado || !Array.isArray(resultado.returning)) throw formatoInesperado();
    // Si se eliminó en otra pestaña entre la lectura y el cambio.
    if (!resultado.returning[0]) throw gastoNoEncontrado();
    return resultado.returning[0];
  }

  async eliminar(id: number, cuentaId: number): Promise<void> {
    const { delete_gastos: resultado } = await this.hasura.request<{ delete_gastos?: { affected_rows?: number } | null }>(ELIMINAR_GASTO, { id, usuarioId: cuentaId });
    if (typeof resultado?.affected_rows !== 'number') throw formatoInesperado();
    if (resultado.affected_rows > 0) return;
    // No se eliminó: no existe en la cuenta (obtener responde 404) o es el ahorro de un ingreso.
    await this.obtener(id, cuentaId);
    throw gastoDeUnIngreso();
  }

  // La base solo revisa que la categoría exista; que sea de la cuenta y esté
  // activa se revisa aquí.
  private async revisarCategoria(categoriaId: number, cuentaId: number): Promise<void> {
    const categoria = await this.categorias.buscar(categoriaId, cuentaId);
    if (!categoria?.activo) {
      const mensaje = 'Elige una categoría activa de tu cuenta.';
      throw errorApi(HttpStatus.UNPROCESSABLE_ENTITY, 'CATEGORIA_NO_VALIDA', mensaje, { categoria_id: mensaje });
    }
  }
}

function vehiculoInactivo() { return errorApi(HttpStatus.CONFLICT, 'VEHICULO_INACTIVO', 'Este vehículo está desactivado y no recibe nuevos gastos.'); }
function gastoDeUnIngreso() { return errorApi(HttpStatus.CONFLICT, 'GASTO_DE_UN_INGRESO', 'Este ahorro se creó con un ingreso. Para cambiarlo, edita o elimina ese ingreso.'); }
function gastoNoEncontrado() { return errorApi(HttpStatus.NOT_FOUND, 'GASTO_NO_ENCONTRADO', 'No encontramos ese gasto en tu cuenta.'); }
