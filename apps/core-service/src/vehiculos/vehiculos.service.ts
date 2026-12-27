import { HttpStatus, Injectable } from '@nestjs/common';
import { errorApi, vehiculoNoEncontrado } from '../common/errores.js';
import { fechaHoy, semestresDe, type RangoDelMes } from '../common/fechas.js';
import { esRechazoPor, formatoInesperado } from '../hasura/hasura.errors.js';
import { HasuraService } from '../hasura/hasura.service.js';
import type { ActualizarVehiculoDto } from './dto/actualizar-vehiculo.dto.js';
import type { CrearVehiculoDto, TipoVehiculo } from './dto/crear-vehiculo.dto.js';
import { DocumentosService, type DocumentosActuales, type Vencimiento } from './documentos.service.js';
import { TIPO_CON_INGRESOS } from './reglas-de-la-base.js';
import {
  ACTUALIZAR_VEHICULO,
  AHORRO_POR_SEMESTRE,
  CREAR_VEHICULO,
  ELIMINAR_VEHICULO,
  FLOTA_DE_LA_CUENTA,
  TOTALES_DEL_MES,
  VEHICULO_DE_LA_CUENTA,
} from './vehiculos.graphql.js';

export interface Vehiculo {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  tipo: TipoVehiculo;
  habilitado_indrive: boolean;
  conductor: string | null;
  cuota_diaria: number | null;
  activo: boolean;
}

export interface Registros {
  ingresos: number;
  gastos: number;
  documentos: number;
}

export interface VehiculoConRegistros extends Vehiculo {
  registros: Registros;
}

// El neto es ingresos menos gastos: puede ser negativo. `registros` dice cuántos ingresos y gastos
// tiene el mes: un ingreso de 0 suma 0, pero el mes ya no está vacío.
export interface TotalesDelMes {
  mes: string;
  ingresos: number;
  gastos: number;
  neto: number;
  registros: { ingresos: number; gastos: number };
}

// Lo ahorrado para la prima del conductor en un semestre («2026-2», de julio a diciembre).
export interface AhorroDelSemestre {
  semestre: string;
  valor: number;
  dias: number;
}

export interface DetalleDelVehiculo extends VehiculoConRegistros {
  totales: TotalesDelMes;
  // El semestre actual y el anterior; null si no es un taxi.
  ahorro_prima: (AhorroDelSemestre & { anterior: AhorroDelSemestre }) | null;
  documentos: DocumentosActuales;
}

export interface Flota {
  vehiculos: Vehiculo[];
  conteos: { vehiculos: number; taxis: number; particulares: number };
  vencimientos: Vencimiento[];
}

// Los datos que la titular puede elegir; el id, la cuenta, el estado y la
// fecha de creación no se reciben del navegador.
type DatosVehiculo = Omit<Vehiculo, 'id' | 'activo'>;

type Conteo = { aggregate?: { count?: unknown } } | undefined;
type Suma = { aggregate?: { sum?: { valor?: unknown } | null } } | undefined;
interface VehiculoGuardado extends Vehiculo {
  ingresos_aggregate?: Conteo;
  gastos_aggregate?: Conteo;
  documentos_aggregate?: Conteo;
}

// Nombres reales en la base, confirmados con la migración inicial.
const PLACA_UNICA = 'vehiculos_usuario_id_placa_key';
const REGISTROS_DEL_VEHICULO = [
  'ingresos_vehiculo_id_fkey',
  'gastos_vehiculo_id_fkey',
  'documentos_vehiculo_id_fkey',
];

// S02, S06 (flota y detalle), S07 y S08. La cuenta siempre sale de la sesión.
@Injectable()
export class VehiculosService {
  constructor(
    private readonly hasura: HasuraService,
    private readonly documentos: DocumentosService,
  ) {}

  async listar(cuentaId: number): Promise<Flota> {
    const [{ vehiculos }, vencimientos] = await Promise.all([
      this.hasura.request<{ vehiculos?: Vehiculo[] }>(FLOTA_DE_LA_CUENTA, { usuarioId: cuentaId }),
      this.documentos.vencimientos(cuentaId),
    ]);
    if (!Array.isArray(vehiculos)) {
      throw formatoInesperado();
    }
    // Los conteos de la flota cuentan solo los vehículos activos.
    const activos = vehiculos.filter((v) => v.activo);
    return {
      vehiculos,
      conteos: {
        vehiculos: activos.length,
        taxis: activos.filter((v) => v.tipo === 'TAXI').length,
        particulares: activos.filter((v) => v.tipo === 'PARTICULAR').length,
      },
      vencimientos,
    };
  }

  async obtener(id: number, cuentaId: number): Promise<VehiculoConRegistros> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: VehiculoGuardado[] }>(
      VEHICULO_DE_LA_CUENTA,
      { id, usuarioId: cuentaId },
    );
    if (!Array.isArray(vehiculos)) {
      throw formatoInesperado();
    }
    const guardado = vehiculos[0];
    if (!guardado) {
      throw vehiculoNoEncontrado();
    }
    const { ingresos_aggregate, gastos_aggregate, documentos_aggregate, ...vehiculo } = guardado;
    return {
      ...vehiculo,
      registros: {
        ingresos: contar(ingresos_aggregate),
        gastos: contar(gastos_aggregate),
        documentos: contar(documentos_aggregate),
      },
    };
  }

  // El detalle de la pantalla del vehículo: sus datos, sus registros, los
  // totales del mes pedido, el ahorro para la prima y su documento más reciente
  // de cada tipo. El ahorro es siempre el de hoy, aunque se pida otro mes.
  async detalle(id: number, cuentaId: number, rango: RangoDelMes): Promise<DetalleDelVehiculo> {
    const [vehiculo, totales, ahorro_prima, documentos] = await Promise.all([
      this.obtener(id, cuentaId),
      this.totalesDelMes(id, cuentaId, rango),
      this.ahorroPrima(id, cuentaId),
      this.documentos.actuales(id, cuentaId),
    ]);
    return { ...vehiculo, totales, ahorro_prima, documentos };
  }

  private async ahorroPrima(id: number, cuentaId: number): Promise<DetalleDelVehiculo['ahorro_prima']> {
    const { actual, anterior } = semestresDe(fechaHoy());
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ actual?: Suma & Conteo; anterior?: Suma & Conteo }> }>(
      AHORRO_POR_SEMESTRE, { id, usuarioId: cuentaId, desdeAnterior: anterior.desde, desde: actual.desde, hasta: actual.hasta },
    );
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    const fila = vehiculos[0];
    if (!fila) return null;
    const ahorrado = ({ semestre }: { semestre: string }, suma?: Suma & Conteo) => ({ semestre, valor: sumar(suma), dias: contar(suma) });
    return { ...ahorrado(actual, fila.actual), anterior: ahorrado(anterior, fila.anterior) };
  }

  private async totalesDelMes(id: number, cuentaId: number, rango: RangoDelMes): Promise<TotalesDelMes> {
    const { vehiculos } = await this.hasura.request<{
      vehiculos?: Array<{ ingresos_aggregate?: Suma & Conteo; gastos_aggregate?: Suma & Conteo }>;
    }>(TOTALES_DEL_MES, { id, usuarioId: cuentaId, desde: rango.desde, hasta: rango.hasta });
    if (!Array.isArray(vehiculos)) {
      throw formatoInesperado();
    }
    const fila = vehiculos[0];
    // Sin vehículo, obtener ya responde 404 VEHICULO_NO_ENCONTRADO.
    if (!fila) {
      return { mes: rango.mes, ingresos: 0, gastos: 0, neto: 0, registros: { ingresos: 0, gastos: 0 } };
    }
    const ingresos = sumar(fila.ingresos_aggregate);
    const gastos = sumar(fila.gastos_aggregate);
    const registros = { ingresos: contar(fila.ingresos_aggregate), gastos: contar(fila.gastos_aggregate) };
    return { mes: rango.mes, ingresos, gastos, neto: ingresos - gastos, registros };
  }

  async crear(dto: CrearVehiculoDto, cuentaId: number): Promise<Vehiculo> {
    const datos = coherente({
      placa: dto.placa,
      marca: dto.marca,
      modelo: dto.modelo,
      tipo: dto.tipo,
      habilitado_indrive: dto.habilitado_indrive ?? false,
      conductor: dto.conductor ?? null,
      cuota_diaria: dto.cuota_diaria ?? null,
    });
    try {
      const { insert_vehiculos_one: creado } = await this.hasura.request<{
        insert_vehiculos_one?: Vehiculo | null;
      }>(CREAR_VEHICULO, { vehiculo: { usuario_id: cuentaId, ...datos } });
      if (!creado) {
        throw formatoInesperado();
      }
      return creado;
    } catch (error) {
      throw traducirPlacaRepetida(error);
    }
  }

  // Junta lo guardado con lo que cambia y revisa el resultado completo, para
  // que una edición parcial no deje un vehículo incoherente. Solo escribe los
  // campos que llegaron: escribir también los leídos devolvería a su valor
  // anterior uno que cambió en otro equipo mientras tanto, como la cuota
  // (hallazgo M-02 de la revisión del 19/12/2026).
  async actualizar(
    id: number,
    dto: ActualizarVehiculoDto,
    cuentaId: number,
  ): Promise<Vehiculo> {
    const { registros, ...guardado } = await this.obtener(id, cuentaId);
    const cambios = camposRecibidos(dto);
    const datos = { ...guardado, ...cambios };

    // S07: los ingresos guardados dependen del tipo y de inDrive.
    const cambiaTipo = datos.tipo !== guardado.tipo;
    const pierdeInDrive = guardado.habilitado_indrive && !datos.habilitado_indrive;
    if (registros.ingresos > 0 && (cambiaTipo || pierdeInDrive)) {
      throw conIngresos();
    }

    coherente(datos);
    if (!hayCambios(guardado, cambios)) {
      return guardado;
    }

    try {
      const { update_vehiculos: resultado } = await this.hasura.request<{
        update_vehiculos?: { affected_rows?: unknown; returning?: Vehiculo[] } | null;
      }>(ACTUALIZAR_VEHICULO, { id, usuarioId: cuentaId, cambios });
      if (typeof resultado?.affected_rows !== 'number' || !Array.isArray(resultado.returning)) {
        throw formatoInesperado();
      }
      // 0 filas: el vehículo se eliminó entre la consulta y el cambio.
      const actualizado = resultado.returning[0];
      if (resultado.affected_rows === 0 || !actualizado) {
        throw vehiculoNoEncontrado();
      }
      return actualizado;
    } catch (error) {
      // Segunda barrera: un ingreso que llegó después de contarlos.
      if (esRechazoPor(error, TIPO_CON_INGRESOS)) {
        throw conIngresos();
      }
      throw traducirPlacaRepetida(error);
    }
  }

  // S08: solo sin ingresos, gastos ni documentos. Con registros, la titular
  // puede desactivarlo para conservarlos.
  async eliminar(id: number, cuentaId: number): Promise<void> {
    const { registros } = await this.obtener(id, cuentaId);
    if (registros.ingresos + registros.gastos + registros.documentos > 0) {
      throw conRegistros();
    }
    try {
      const { delete_vehiculos: resultado } = await this.hasura.request<{
        delete_vehiculos?: { affected_rows?: unknown } | null;
      }>(ELIMINAR_VEHICULO, { id, usuarioId: cuentaId });
      if (typeof resultado?.affected_rows !== 'number') {
        throw formatoInesperado();
      }
      if (resultado.affected_rows === 0) {
        throw vehiculoNoEncontrado();
      }
    } catch (error) {
      // Segunda barrera: si llegó un registro después de contarlos, la base
      // rechaza la eliminación por la clave foránea.
      if (esRechazoPor(error, ...REGISTROS_DEL_VEHICULO)) {
        throw conRegistros();
      }
      throw error;
    }
  }
}

// Reglas de S02 que dependen del tipo. Devuelve los datos tal como se guardan.
function coherente(datos: DatosVehiculo): DatosVehiculo {
  if (datos.tipo === 'TAXI') {
    if (datos.cuota_diaria === null) {
      throw tipoIncoherente('cuota_diaria', 'Un taxi necesita su cuota diaria.');
    }
    if (datos.habilitado_indrive) {
      throw tipoIncoherente('habilitado_indrive', 'Un taxi no se habilita para inDrive.');
    }
  } else {
    if (datos.cuota_diaria !== null) {
      throw tipoIncoherente('cuota_diaria', 'Un particular no lleva cuota diaria.');
    }
    if (datos.conductor !== null) {
      throw tipoIncoherente('conductor', 'Un particular no lleva conductor.');
    }
  }
  return datos;
}

// En el conductor y la cuota, null quiere decir «sin»: solo se descarta lo que no llegó.
function camposRecibidos(dto: ActualizarVehiculoDto): Partial<Omit<Vehiculo, 'id'>> {
  const { placa, marca, modelo, tipo, habilitado_indrive, conductor, cuota_diaria, activo } = dto;
  const campos = { placa, marca, modelo, tipo, habilitado_indrive, conductor, cuota_diaria, activo };
  return Object.fromEntries(Object.entries(campos).filter(([, valor]) => valor !== undefined));
}

function hayCambios(guardado: Vehiculo, cambios: Partial<Vehiculo>): boolean {
  return (Object.keys(cambios) as (keyof Vehiculo)[]).some(
    (campo) => cambios[campo] !== guardado[campo],
  );
}

function contar(conteo: Conteo): number {
  const total = conteo?.aggregate?.count;
  if (typeof total !== 'number') {
    throw formatoInesperado();
  }
  return total;
}

// Un mes sin registros suma null. Según la configuración de Hasura, una suma
// grande puede llegar como texto: se acepta si son solo dígitos.
function sumar(suma: Suma): number {
  const totales = suma?.aggregate?.sum;
  if (!totales || !('valor' in totales)) {
    throw formatoInesperado();
  }
  const valor = totales.valor;
  if (valor === null) {
    return 0;
  }
  if (typeof valor === 'number' && Number.isSafeInteger(valor)) {
    return valor;
  }
  if (typeof valor === 'string' && /^\d+$/.test(valor) && Number.isSafeInteger(Number(valor))) {
    return Number(valor);
  }
  throw formatoInesperado();
}

function traducirPlacaRepetida(error: unknown): unknown {
  if (esRechazoPor(error, PLACA_UNICA)) {
    const mensaje = 'Ya tienes un vehículo con esa placa.';
    return errorApi(HttpStatus.CONFLICT, 'PLACA_REPETIDA', mensaje, { placa: mensaje });
  }
  return error;
}

function tipoIncoherente(campo: keyof DatosVehiculo, mensaje: string) {
  return errorApi(HttpStatus.UNPROCESSABLE_ENTITY, 'TIPO_INCOHERENTE', mensaje, {
    [campo]: mensaje,
  });
}

function conIngresos() {
  return errorApi(
    HttpStatus.CONFLICT,
    'VEHICULO_CON_INGRESOS',
    'Este vehículo ya tiene ingresos: no puede cambiar de tipo ni dejar de estar habilitado para inDrive.',
  );
}

function conRegistros() {
  return errorApi(
    HttpStatus.CONFLICT,
    'VEHICULO_CON_REGISTROS',
    'Este vehículo tiene ingresos, gastos o documentos. Desactívalo para conservarlos.',
  );
}
