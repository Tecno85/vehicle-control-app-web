import { HttpStatus, Injectable } from '@nestjs/common';
import { errorApi, vehiculoNoEncontrado } from '../common/errores.js';
import { revisarFechaNoFutura } from '../common/fechas.js';
import { esRechazoPor, formatoInesperado } from '../hasura/hasura.errors.js';
import { HasuraService } from '../hasura/hasura.service.js';
import type { ActualizarIngresoDto } from './dto/actualizar-ingreso.dto.js';
import type { CrearIngresoDto } from './dto/crear-ingreso.dto.js';
import { INGRESO_SEGUN_TIPO, VEHICULO_ACTIVO_AL_REGISTRAR } from './reglas-de-la-base.js';
import {
  ACTUALIZAR_INGRESO, AHORRO_DEL_DIA, CREAR_INGRESO, ELIMINAR_INGRESO, INGRESO_DE_LA_CUENTA, INGRESOS_DEL_VEHICULO, VEHICULO_PARA_INGRESO,
} from './ingresos.graphql.js';

export type TipoIngreso = 'TAXI' | 'INDRIVE';
export interface Ingreso {
  id: number; vehiculo_id: number; tipo: TipoIngreso; fecha: string; valor: number;
  cuota_referencia: number | null; motivo: string | null; nota: string | null;
  // El valor del ahorro para la prima que se guardó con el ingreso, o null si no tiene.
  ahorro_prima: number | null;
}
// Para la página de edición: el ingreso con la placa y el estado de su vehículo.
export interface IngresoConVehiculo extends Ingreso {
  vehiculo: { id: number; placa: string; tipo: 'TAXI' | 'PARTICULAR'; activo: boolean };
}
// Por qué un ingreso que alcanza para el ahorro se guardó sin crearlo.
export type AhorroOmitido = 'CATEGORIA_DESACTIVADA' | 'YA_REGISTRADO';
export interface IngresoCreado extends Ingreso { ahorro_omitido: AhorroOmitido | null }
type IngresoGuardado = Omit<Ingreso, 'ahorro_prima'>;
// Solo para decidir sobre el ahorro: `creado_en` no sale en la API.
interface IngresoLeido extends IngresoConVehiculo { creado_en: string }
interface AhorroNuevo { vehiculo_id: number; categoria_id: number; fecha: string; valor: number; descripcion: string }
interface ConGastos { gastos: Array<{ valor: number }> }
interface VehiculoIngreso { id: number; activo: boolean; tipo: 'TAXI' | 'PARTICULAR'; habilitado_indrive: boolean; cuota_diaria: number | null }

const RESTRICCION_FECHA = 'ingresos_vehiculo_id_fecha_key';
const RESTRICCION_INGRESO_DEL_AHORRO = 'gastos_ingreso_id_fkey';
const RESTRICCION_UN_AHORRO = 'gastos_ingreso_id_key';

// Katerin deja este valor de cada ingreso del taxi, aunque no se complete la
// cuota. Con un ingreso menor no alcanza, y no se crea el ahorro.
export const AHORRO_PRIMA = 5000;

// Cuando ya estaba publicado el ahorro automático (26/12/2026, 10:00 a. m. en
// Bogotá). El de los ingresos registrados antes se guardó a mano, si se guardó.
const AHORRO_AUTOMATICO_DESDE = Date.parse('2026-12-26T10:00:00-05:00');

@Injectable()
export class IngresosService {
  constructor(private readonly hasura: HasuraService) {}

  async listar(vehiculoId: number, cuentaId: number): Promise<Ingreso[]> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ ingresos?: Array<IngresoGuardado & ConGastos> }> }>(INGRESOS_DEL_VEHICULO, { id: vehiculoId, usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    // Un vehículo de otra cuenta o inexistente: 404, como al registrar.
    if (!vehiculos[0]) throw vehiculoNoEncontrado();
    if (!Array.isArray(vehiculos[0].ingresos)) throw formatoInesperado();
    return vehiculos[0].ingresos.map(conAhorro);
  }

  async crear(vehiculoId: number, dto: CrearIngresoDto, cuentaId: number): Promise<IngresoCreado> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: VehiculoIngreso[] }>(VEHICULO_PARA_INGRESO, { id: vehiculoId, usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    const vehiculo = vehiculos[0];
    if (!vehiculo) throw vehiculoNoEncontrado();
    if (!vehiculo.activo) throw vehiculoInactivo();
    const taxi = vehiculo.tipo === 'TAXI';
    if (!taxi && !vehiculo.habilitado_indrive) throw errorApi(HttpStatus.UNPROCESSABLE_ENTITY, 'VEHICULO_SIN_INDRIVE', 'Este particular no está habilitado para inDrive.');
    const cuotaReferencia = taxi ? vehiculo.cuota_diaria : null;
    const datos = { fecha: dto.fecha, valor: dto.valor, motivo: dto.motivo || null, nota: dto.nota || null };
    revisarReglas(datos, cuotaReferencia);
    const { ahorro, omitido } = taxi && datos.valor >= AHORRO_PRIMA ? await this.prepararAhorro(vehiculoId, datos.fecha, cuentaId) : { ahorro: null, omitido: null };
    try {
      // El ahorro va dentro del ingreso: Hasura guarda los dos o ninguno.
      const { insert_ingresos_one: ingreso } = await this.hasura.request<{ insert_ingresos_one?: IngresoGuardado | null }>(CREAR_INGRESO, { ingreso: {
        vehiculo_id: vehiculoId, tipo: taxi ? 'TAXI' : 'INDRIVE', cuota_referencia: cuotaReferencia, ...datos,
        ...(ahorro && { gastos: { data: [ahorro] } }),
      } });
      if (!ingreso) throw formatoInesperado();
      return { ...ingreso, ahorro_prima: ahorro && AHORRO_PRIMA, ahorro_omitido: omitido };
    } catch (error) {
      throw fechaRepetidaOError(error);
    }
  }

  async obtener(id: number, cuentaId: number): Promise<IngresoConVehiculo> {
    const { creado_en: _creado, ...ingreso } = await this.leer(id, cuentaId);
    return ingreso;
  }

  private async leer(id: number, cuentaId: number): Promise<IngresoLeido> {
    const { ingresos } = await this.hasura.request<{ ingresos?: Array<Omit<IngresoLeido, 'ahorro_prima'> & ConGastos> }>(INGRESO_DE_LA_CUENTA, { id, usuarioId: cuentaId });
    if (!Array.isArray(ingresos)) throw formatoInesperado();
    if (!ingresos[0]) throw ingresoNoEncontrado();
    return conAhorro(ingresos[0]);
  }

  // S10: se juntan los cambios con el ingreso guardado y se revisan las mismas
  // reglas que al registrarlo, con la cuota de referencia guardada. El tipo y
  // la cuota no cambian. Se permite aunque el vehículo esté desactivado
  // (decisión de Ivan del 27/11/2026).
  async actualizar(id: number, dto: ActualizarIngresoDto, cuentaId: number): Promise<Ingreso> {
    const actual = await this.leer(id, cuentaId);
    const datos = {
      fecha: dto.fecha ?? actual.fecha,
      valor: dto.valor ?? actual.valor,
      motivo: dto.motivo === undefined ? actual.motivo : dto.motivo || null,
      nota: dto.nota === undefined ? actual.nota : dto.nota || null,
    };
    revisarReglas(datos, actual.cuota_referencia);
    const { quitarAhorro, ahorro } = await this.cambiosDelAhorro(actual, datos, cuentaId);
    try {
      const { update_ingresos: resultado } = await this.hasura.request<{ update_ingresos?: { returning?: IngresoGuardado[] } | null }>(ACTUALIZAR_INGRESO, {
        id, usuarioId: cuentaId, cambios: datos, fecha: datos.fecha, quitarAhorro, ahorro: ahorro ? [{ ...ahorro, ingreso_id: id }] : [],
      });
      if (!resultado || !Array.isArray(resultado.returning)) throw formatoInesperado();
      // Si se eliminó en otra pestaña entre la lectura y el cambio.
      if (!resultado.returning[0]) throw ingresoNoEncontrado();
      const conservado = quitarAhorro ? null : actual.ahorro_prima;
      return { ...resultado.returning[0], ahorro_prima: ahorro ? AHORRO_PRIMA : conservado };
    } catch (error) {
      throw fechaRepetidaOError(error);
    }
  }

  async eliminar(id: number, cuentaId: number): Promise<void> {
    const { delete_ingresos: resultado } = await this.hasura.request<{ delete_ingresos?: { affected_rows?: number } | null }>(ELIMINAR_INGRESO, { id, usuarioId: cuentaId });
    if (typeof resultado?.affected_rows !== 'number') throw formatoInesperado();
    if (resultado.affected_rows === 0) throw ingresoNoEncontrado();
  }

  // El gasto del ahorro para ese día, o por qué no corresponde crearlo: Katerin ya
  // registró ese ahorro a mano, o la cuenta no tiene su categoría activa.
  private async prepararAhorro(vehiculoId: number, fecha: string, cuentaId: number): Promise<{ ahorro: AhorroNuevo; omitido: null } | { ahorro: null; omitido: AhorroOmitido }> {
    const { categoriaId, yaRegistrado } = await this.ahorroDelDia(vehiculoId, fecha, cuentaId);
    if (yaRegistrado) return { ahorro: null, omitido: 'YA_REGISTRADO' };
    if (categoriaId === undefined) return { ahorro: null, omitido: 'CATEGORIA_DESACTIVADA' };
    return { ahorro: { vehiculo_id: vehiculoId, categoria_id: categoriaId, fecha, valor: AHORRO_PRIMA, descripcion: 'Ahorro para la prima del conductor' }, omitido: null };
  }

  // El ahorro sigue a su ingreso. Uno guardado sin ahorro lo recibe cuando su valor
  // pasa a alcanzar, o cuando cambia de fecha: pudo perderlo al pasar por error a un
  // día que ya lo tenía a mano. Lo segundo no aplica a los ingresos anteriores a
  // esta función. Un vehículo desactivado no recibe gastos nuevos.
  private async cambiosDelAhorro(actual: IngresoLeido, datos: { fecha: string; valor: number }, cuentaId: number) {
    const alcanza = actual.tipo === 'TAXI' && datos.valor >= AHORRO_PRIMA;
    if (actual.ahorro_prima !== null) {
      // Si pasa a un día con el ahorro registrado a mano, queda solo ese.
      const repetido = alcanza && datos.fecha !== actual.fecha && (await this.ahorroDelDia(actual.vehiculo_id, datos.fecha, cuentaId)).yaRegistrado;
      return { quitarAhorro: !alcanza || repetido, ahorro: null };
    }
    const empiezaAAlcanzar = actual.valor < AHORRO_PRIMA;
    const cambiaDeDia = datos.fecha !== actual.fecha && Date.parse(actual.creado_en) >= AHORRO_AUTOMATICO_DESDE;
    const leCorresponde = alcanza && actual.vehiculo.activo && (empiezaAAlcanzar || cambiaDeDia);
    return { quitarAhorro: false, ahorro: leCorresponde ? (await this.prepararAhorro(actual.vehiculo_id, datos.fecha, cuentaId)).ahorro : null };
  }

  private async ahorroDelDia(vehiculoId: number, fecha: string, cuentaId: number) {
    const { categorias_gasto: categorias, gastos } = await this.hasura.request<{ categorias_gasto?: Array<{ id: number }>; gastos?: unknown[] }>(AHORRO_DEL_DIA, { vehiculoId, usuarioId: cuentaId, fecha });
    if (!Array.isArray(categorias) || !Array.isArray(gastos)) throw formatoInesperado();
    return { categoriaId: categorias[0]?.id, yaRegistrado: gastos.length > 0 };
  }
}

// En la API, el ahorro es un valor del ingreso y no la lista de gastos de Hasura.
function conAhorro<T extends ConGastos>({ gastos, ...ingreso }: T) {
  if (!Array.isArray(gastos)) throw formatoInesperado();
  return { ...ingreso, ahorro_prima: gastos[0]?.valor ?? null };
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
  // El ingreso se eliminó, o recibió su ahorro, en otra pestaña mientras se guardaba.
  if (esRechazoPor(error, RESTRICCION_INGRESO_DEL_AHORRO)) return ingresoNoEncontrado();
  if (esRechazoPor(error, RESTRICCION_UN_AHORRO)) return errorApi(HttpStatus.CONFLICT, 'INGRESO_CAMBIO', 'El ingreso cambió mientras guardabas. Vuelve a cargar la página e inténtalo otra vez.');
  if (esRechazoPor(error, INGRESO_SEGUN_TIPO)) return errorApi(HttpStatus.CONFLICT, 'VEHICULO_CAMBIO', 'El vehículo cambió mientras guardabas. Vuelve a cargar la página e inténtalo otra vez.');
  return error;
}

function vehiculoInactivo() { return errorApi(HttpStatus.CONFLICT, 'VEHICULO_INACTIVO', 'Este vehículo está desactivado y no recibe nuevos ingresos.'); }

function ingresoNoEncontrado() { return errorApi(HttpStatus.NOT_FOUND, 'INGRESO_NO_ENCONTRADO', 'No encontramos ese ingreso en tu cuenta.'); }
