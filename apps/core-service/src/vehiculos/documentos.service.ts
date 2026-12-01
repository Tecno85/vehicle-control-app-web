import { HttpStatus, Injectable } from '@nestjs/common';
import { errorApi } from '../common/errores.js';
import { diasEntre, fechaHoy } from '../common/fechas.js';
import { esRechazoPor, formatoInesperado } from '../hasura/hasura.errors.js';
import { HasuraService } from '../hasura/hasura.service.js';
import type { ActualizarDocumentoDto } from './dto/actualizar-documento.dto.js';
import type { CrearDocumentoDto, TipoDocumento } from './dto/crear-documento.dto.js';
import { VEHICULO_ACTIVO_AL_REGISTRAR } from './reglas-de-la-base.js';
import {
  ACTUALIZAR_DOCUMENTO, CREAR_DOCUMENTO, DOCUMENTO_DE_LA_CUENTA, DOCUMENTOS_DE_LA_FLOTA, DOCUMENTOS_DEL_VEHICULO,
  ELIMINAR_DOCUMENTO, VEHICULO_PARA_DOCUMENTO,
} from './documentos.graphql.js';

// Con cuántos días de anticipación un documento pasa a «por vencer» y entra en
// los próximos vencimientos de la flota (decisión de Ivan del 28/11/2026).
export const DIAS_DE_AVISO = 15;

export type EstadoDocumento = 'VIGENTE' | 'POR_VENCER' | 'VENCIDO' | 'RENOVADO';

interface DocumentoGuardado {
  id: number; vehiculo_id: number; tipo: TipoDocumento; nombre: string; vencimiento: string;
}
// dias: los que faltan para el vencimiento, contados desde hoy en Bogotá;
// negativo si ya venció.
export interface Documento extends DocumentoGuardado {
  estado: EstadoDocumento; dias: number;
}
// Para la página de edición: el documento con la placa y el estado de su vehículo.
export interface DocumentoConVehiculo extends Documento {
  vehiculo: { id: number; placa: string; tipo: 'TAXI' | 'PARTICULAR'; activo: boolean };
}
// El más reciente de cada tipo, o null si el vehículo no tiene ninguno.
export type DocumentosActuales = Record<TipoDocumento, Documento | null>;
export interface Vencimiento extends Documento {
  vehiculo: { id: number; placa: string };
}

type Marca = Pick<DocumentoGuardado, 'id' | 'tipo' | 'vencimiento'>;

// El más reciente de un tipo es el que vence más tarde; si dos vencen el mismo
// día, el último registrado. Así cada tipo tiene uno solo.
function esPosterior(a: Marca, b: Marca): boolean {
  return a.vencimiento > b.vencimiento || (a.vencimiento === b.vencimiento && a.id > b.id);
}

// El estado no se guarda: depende de hoy y de los demás documentos del vehículo.
// Uno renovado (hay otro más reciente del mismo tipo) queda como historial y
// no avisa, aunque haya vencido.
export function estadoDelDocumento(documento: Marca, delVehiculo: Marca[], hoy: string): { estado: EstadoDocumento; dias: number } {
  const dias = diasEntre(hoy, documento.vencimiento);
  if (delVehiculo.some((otro) => otro.id !== documento.id && otro.tipo === documento.tipo && esPosterior(otro, documento))) {
    return { estado: 'RENOVADO', dias };
  }
  if (dias < 0) return { estado: 'VENCIDO', dias };
  return { estado: dias <= DIAS_DE_AVISO ? 'POR_VENCER' : 'VIGENTE', dias };
}

// S05 (registrar), S12 (editar y eliminar) y, de S06, los documentos del
// detalle y los próximos vencimientos de la flota. Sin archivos en la primera versión.
@Injectable()
export class DocumentosService {
  constructor(private readonly hasura: HasuraService) {}

  async listar(vehiculoId: number, cuentaId: number): Promise<Documento[]> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ documentos?: DocumentoGuardado[] }> }>(DOCUMENTOS_DEL_VEHICULO, { id: vehiculoId, usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    if (!vehiculos[0]) throw vehiculoNoEncontrado();
    const documentos = revisados(vehiculos[0].documentos);
    const hoy = fechaHoy();
    return documentos.map((d) => conEstado(d, documentos, hoy));
  }

  async actuales(vehiculoId: number, cuentaId: number): Promise<DocumentosActuales> {
    const vigentes = (await this.listar(vehiculoId, cuentaId)).filter((d) => d.estado !== 'RENOVADO');
    return {
      SOAT: vigentes.find((d) => d.tipo === 'SOAT') ?? null,
      TECNOMECANICA: vigentes.find((d) => d.tipo === 'TECNOMECANICA') ?? null,
    };
  }

  async crear(vehiculoId: number, dto: CrearDocumentoDto, cuentaId: number): Promise<Documento> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ id: number; activo: boolean; documentos?: Marca[] }> }>(VEHICULO_PARA_DOCUMENTO, { id: vehiculoId, usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    if (!vehiculos[0]) throw vehiculoNoEncontrado();
    if (!vehiculos[0].activo) throw vehiculoInactivo();
    const otros = revisados(vehiculos[0].documentos);
    const { insert_documentos_one: documento } = await this.hasura.request<{ insert_documentos_one?: DocumentoGuardado | null }>(CREAR_DOCUMENTO, { documento: {
      vehiculo_id: vehiculoId, tipo: dto.tipo, nombre: dto.nombre, vencimiento: dto.vencimiento,
    } }).catch((error: unknown) => {
      // El vehículo se desactivó mientras se guardaba el documento.
      throw esRechazoPor(error, VEHICULO_ACTIVO_AL_REGISTRAR) ? vehiculoInactivo() : error;
    });
    if (!documento) throw formatoInesperado();
    const [nuevo] = revisados([documento]);
    return conEstado(nuevo, [...otros, nuevo], fechaHoy());
  }

  async obtener(id: number, cuentaId: number): Promise<DocumentoConVehiculo> {
    const { vehiculo, otros, ...documento } = await this.buscar(id, cuentaId);
    return { ...conEstado(documento, otros, fechaHoy()), vehiculo };
  }

  // S12: se permite aunque el vehículo esté desactivado (decisión de Ivan del 27/11/2026).
  async actualizar(id: number, dto: ActualizarDocumentoDto, cuentaId: number): Promise<Documento> {
    const actual = await this.buscar(id, cuentaId);
    const cambios = {
      tipo: dto.tipo ?? actual.tipo,
      nombre: dto.nombre ?? actual.nombre,
      vencimiento: dto.vencimiento ?? actual.vencimiento,
    };
    const { update_documentos: resultado } = await this.hasura.request<{ update_documentos?: { returning?: DocumentoGuardado[] } | null }>(ACTUALIZAR_DOCUMENTO, { id, usuarioId: cuentaId, cambios });
    if (!resultado || !Array.isArray(resultado.returning)) throw formatoInesperado();
    // Si se eliminó en otra pestaña entre la lectura y el cambio.
    if (!resultado.returning[0]) throw documentoNoEncontrado();
    const [cambiado] = revisados(resultado.returning);
    // El estado se calcula con los demás documentos y este con sus datos nuevos.
    return conEstado(cambiado, [...actual.otros.filter((d) => d.id !== id), cambiado], fechaHoy());
  }

  async eliminar(id: number, cuentaId: number): Promise<void> {
    const { delete_documentos: resultado } = await this.hasura.request<{ delete_documentos?: { affected_rows?: number } | null }>(ELIMINAR_DOCUMENTO, { id, usuarioId: cuentaId });
    if (typeof resultado?.affected_rows !== 'number') throw formatoInesperado();
    if (resultado.affected_rows === 0) throw documentoNoEncontrado();
  }

  // Próximos vencimientos de la flota: el más reciente de cada tipo de los
  // vehículos activos, si ya venció o vence dentro de DIAS_DE_AVISO días. El
  // más atrasado va primero.
  async vencimientos(cuentaId: number): Promise<Vencimiento[]> {
    const { vehiculos } = await this.hasura.request<{ vehiculos?: Array<{ id: number; placa: string; documentos?: DocumentoGuardado[] }> }>(DOCUMENTOS_DE_LA_FLOTA, { usuarioId: cuentaId });
    if (!Array.isArray(vehiculos)) throw formatoInesperado();
    const hoy = fechaHoy();
    return vehiculos
      .flatMap((vehiculo) => {
        const documentos = revisados(vehiculo.documentos);
        return documentos.map((d) => ({ ...conEstado(d, documentos, hoy), vehiculo: { id: vehiculo.id, placa: vehiculo.placa } }));
      })
      .filter((d) => d.estado === 'VENCIDO' || d.estado === 'POR_VENCER')
      .sort((a, b) => a.vencimiento.localeCompare(b.vencimiento) || a.vehiculo.placa.localeCompare(b.vehiculo.placa) || a.tipo.localeCompare(b.tipo));
  }

  // El documento con los demás del mismo vehículo, que deciden si está renovado.
  private async buscar(id: number, cuentaId: number) {
    type Guardado = DocumentoGuardado & { vehiculo?: DocumentoConVehiculo['vehiculo'] & { documentos?: Marca[] } };
    const { documentos } = await this.hasura.request<{ documentos?: Guardado[] }>(DOCUMENTO_DE_LA_CUENTA, { id, usuarioId: cuentaId });
    if (!Array.isArray(documentos)) throw formatoInesperado();
    const guardado = documentos[0];
    if (!guardado) throw documentoNoEncontrado();
    if (!guardado.vehiculo) throw formatoInesperado();
    const { vehiculo: { documentos: otros, ...vehiculo }, ...documento } = guardado;
    const [revisado] = revisados([documento]);
    return { ...revisado, vehiculo, otros: revisados(otros) };
  }
}

// Revisa lo que llega de Hasura antes de contar días: sin una fecha AAAA-MM-DD
// el estado saldría mal, así que se responde como cualquier formato inesperado.
function revisados<T extends Marca>(documentos: T[] | undefined): T[] {
  if (!Array.isArray(documentos)) throw formatoInesperado();
  for (const d of documentos) {
    if (typeof d.vencimiento !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d.vencimiento)) throw formatoInesperado();
  }
  return documentos;
}

function conEstado(documento: DocumentoGuardado, delVehiculo: Marca[], hoy: string): Documento {
  const { id, vehiculo_id, tipo, nombre, vencimiento } = documento;
  return { id, vehiculo_id, tipo, nombre, vencimiento, ...estadoDelDocumento(documento, delVehiculo, hoy) };
}

function vehiculoNoEncontrado() { return errorApi(HttpStatus.NOT_FOUND, 'VEHICULO_NO_ENCONTRADO', 'No encontramos ese vehículo en tu cuenta.'); }
function vehiculoInactivo() { return errorApi(HttpStatus.CONFLICT, 'VEHICULO_INACTIVO', 'Este vehículo está desactivado y no recibe nuevos documentos.'); }
function documentoNoEncontrado() { return errorApi(HttpStatus.NOT_FOUND, 'DOCUMENTO_NO_ENCONTRADO', 'No encontramos ese documento en tu cuenta.'); }
