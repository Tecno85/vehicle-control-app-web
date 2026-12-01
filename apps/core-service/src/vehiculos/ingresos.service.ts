import { HttpStatus, Injectable } from '@nestjs/common';
import { errorApi } from '../common/errores.js';
import { revisarFechaNoFutura } from '../common/fechas.js';
import { esRechazoPor, formatoInesperado } from '../hasura/hasura.errors.js';
import { HasuraService } from '../hasura/hasura.service.js';
import type { ActualizarIngresoDto } from './dto/actualizar-ingreso.dto.js';
import type { CrearIngresoDto } from './dto/crear-ingreso.dto.js';
import { INGRESO_SEGUN_TIPO, VEHICULO_ACTIVO_AL_REGISTRAR } from './reglas-de-la-base.js';
import {
  ACTUALIZAR_INGRESO, CREAR_INGRESO, ELIMINAR_INGRESO, INGRESO_DE_LA_CUENTA, INGRESOS_DEL_VEHICULO, VEHICULO_PARA_INGRESO,
} from './ingresos.graphql.js';

export type TipoIngreso = 'TAXI' | 'INDRIVE';
export interface Ingreso {
  id: number; vehiculo_id: number; tipo: TipoIngreso; fecha: string; valor: number;
  cuota_referencia: number | null; motivo: string | null; nota: string | null;
}
// Para la página de edición: el ingreso con la placa y el estado de su vehículo.
export interface IngresoConVehiculo extends Ingreso {
  vehiculo: { id: number; placa: string; tipo: 'TAXI' | 'PARTICULAR'; activo: boolean };
}
interface VehiculoIngreso { id: number; activo: boolean; tipo: 'TAXI' | 'PARTICULAR'; habilitado_indrive: boolean; cuota_diaria: number | null }

const RESTRICCION_FECHA = 'ingresos_vehiculo_id_fecha_key';

@Injectable()
export class IngresosService {
  constructor(private readonly hasura: HasuraService) {}

  async listar(vehiculoId: number, cuentaId: number): Promise<Ingreso[]> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ ingresos?: Ingreso[] }> }>(INGRESOS_DEL_VEHICULO, { id: vehiculoId, usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    // Un vehículo de otra cuenta o inexistente: 404, como al registrar.
    if (!vehiculos[0]) throw vehiculoNoEncontrado();
    if (!Array.isArray(vehiculos[0].ingresos)) throw formatoInesperado();
    return vehiculos[0].ingresos;
  }

  async crear(vehiculoId: number, dto: CrearIngresoDto, cuentaId: number): Promise<Ingreso> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: VehiculoIngreso[] }>(VEHICULO_PARA_INGRESO, { id: vehiculoId, usuarioId: cuentaId });
    const vehiculo = vehiculos?.[0];
    if (!vehiculo) throw vehiculoNoEncontrado();
    if (!vehiculo.activo) throw vehiculoInactivo();
    const taxi = vehiculo.tipo === 'TAXI';
    if (!taxi && !vehiculo.habilitado_indrive) throw errorApi(HttpStatus.UNPROCESSABLE_ENTITY, 'VEHICULO_SIN_INDRIVE', 'Este particular no está habilitado para inDrive.');
    const cuotaReferencia = taxi ? vehiculo.cuota_diaria : null;
    const datos = { fecha: dto.fecha, valor: dto.valor, motivo: dto.motivo || null, nota: dto.nota || null };
    revisarReglas(datos, cuotaReferencia);
    try {
      const { insert_ingresos_one: ingreso } = await this.hasura.request<{ insert_ingresos_one?: Ingreso | null }>(CREAR_INGRESO, { ingreso: { vehiculo_id: vehiculoId, tipo: taxi ? 'TAXI' : 'INDRIVE', cuota_referencia: cuotaReferencia, ...datos } });
      if (!ingreso) throw formatoInesperado();
      return ingreso;
    } catch (error) {
      throw fechaRepetidaOError(error);
    }
  }

  async obtener(id: number, cuentaId: number): Promise<IngresoConVehiculo> {
    const { ingresos } = await this.hasura.request<{ ingresos?: IngresoConVehiculo[] }>(INGRESO_DE_LA_CUENTA, { id, usuarioId: cuentaId });
    if (!Array.isArray(ingresos)) throw formatoInesperado();
    if (!ingresos[0]) throw ingresoNoEncontrado();
    return ingresos[0];
  }

  // S10: se juntan los cambios con el ingreso guardado y se revisan las mismas
  // reglas que al registrarlo, con la cuota de referencia guardada. El tipo y
  // la cuota no cambian. Se permite aunque el vehículo esté desactivado
  // (decisión de Ivan del 27/11/2026).
  async actualizar(id: number, dto: ActualizarIngresoDto, cuentaId: number): Promise<Ingreso> {
    const actual = await this.obtener(id, cuentaId);
    const datos = {
      fecha: dto.fecha ?? actual.fecha,
      valor: dto.valor ?? actual.valor,
      motivo: dto.motivo === undefined ? actual.motivo : dto.motivo || null,
      nota: dto.nota === undefined ? actual.nota : dto.nota || null,
    };
    revisarReglas(datos, actual.cuota_referencia);
    try {
      const { update_ingresos: resultado } = await this.hasura.request<{ update_ingresos?: { returning?: Ingreso[] } | null }>(ACTUALIZAR_INGRESO, { id, usuarioId: cuentaId, cambios: datos });
      if (!resultado || !Array.isArray(resultado.returning)) throw formatoInesperado();
      // Si se eliminó en otra pestaña entre la lectura y el cambio.
      if (!resultado.returning[0]) throw ingresoNoEncontrado();
      return resultado.returning[0];
    } catch (error) {
      throw fechaRepetidaOError(error);
    }
  }

  async eliminar(id: number, cuentaId: number): Promise<void> {
    const { delete_ingresos: resultado } = await this.hasura.request<{ delete_ingresos?: { affected_rows?: number } | null }>(ELIMINAR_INGRESO, { id, usuarioId: cuentaId });
    if (typeof resultado?.affected_rows !== 'number') throw formatoInesperado();
    if (resultado.affected_rows === 0) throw ingresoNoEncontrado();
  }
}

// Reglas de S03 que también aplican al editar (S10). La base las repite, pero
// aquí se revisan antes para responder con un mensaje claro por campo.
function revisarReglas(datos: { fecha: string; valor: number; motivo: string | null }, cuotaReferencia: number | null): void {
  revisarFechaNoFutura(datos.fecha);
  if (cuotaReferencia !== null && datos.valor !== cuotaReferencia && !datos.motivo) throw errorApi(HttpStatus.UNPROCESSABLE_ENTITY, 'MOTIVO_REQUERIDO', 'Escribe el motivo porque el valor recibido es distinto de la cuota.', { motivo: 'Escribe el motivo porque el valor recibido es distinto de la cuota.' });
}

function fechaRepetidaOError(error: unknown): unknown {
  if (esRechazoPor(error, RESTRICCION_FECHA)) return errorApi(HttpStatus.CONFLICT, 'INGRESO_DUPLICADO', 'Ya existe un ingreso para ese vehículo y esa fecha.');
  // El vehículo se desactivó o cambió de tipo mientras se guardaba el ingreso.
  if (esRechazoPor(error, VEHICULO_ACTIVO_AL_REGISTRAR)) return vehiculoInactivo();
  if (esRechazoPor(error, INGRESO_SEGUN_TIPO)) return errorApi(HttpStatus.CONFLICT, 'VEHICULO_CAMBIO', 'El vehículo cambió mientras guardabas. Vuelve a cargar la página e inténtalo otra vez.');
  return error;
}

function vehiculoInactivo() { return errorApi(HttpStatus.CONFLICT, 'VEHICULO_INACTIVO', 'Este vehículo está desactivado y no recibe nuevos ingresos.'); }

function vehiculoNoEncontrado() { return errorApi(HttpStatus.NOT_FOUND, 'VEHICULO_NO_ENCONTRADO', 'No encontramos ese vehículo en tu cuenta.'); }
function ingresoNoEncontrado() { return errorApi(HttpStatus.NOT_FOUND, 'INGRESO_NO_ENCONTRADO', 'No encontramos ese ingreso en tu cuenta.'); }
