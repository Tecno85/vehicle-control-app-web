import { HasuraError } from '../src/hasura/hasura.errors.js';

// Hasura en memoria para las pruebas e2e: responde solo las consultas que usa
// core-service, reconocidas por su nombre, y aplica las mismas reglas de las
// tablas: en sesiones, token_hash único y vencimiento dentro del límite total;
// en vehiculos, la placa única por cuenta, las reglas de tipo y las claves
// foráneas de sus registros; en ingresos, una fecha por vehículo y el motivo
// del taxi; en categorias_gasto, el nombre único por cuenta sin distinguir
// mayúsculas; en gastos, el valor mayor que cero y la clave foránea de su
// categoría, y un ahorro por ingreso; en documentos, el tipo SOAT o TECNOMECANICA. Rechaza los campos
// que no son de la tabla, como Hasura con vehiculos_insert_input,
// vehiculos_set_input, ingresos_set_input y los de gastos, categorías y documentos.
export interface UsuarioSimulado {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
  contrasena_hash: string;
}

export interface VehiculoSimulado {
  id: number;
  usuario_id: number;
  placa: string;
  marca: string;
  modelo: string;
  tipo: 'TAXI' | 'PARTICULAR';
  habilitado_indrive: boolean;
  conductor: string | null;
  cuota_diaria: number | null;
  activo: boolean;
}

export interface SesionSimulada {
  id: number;
  usuario_id: number;
  token_hash: string;
  familia: string;
  familia_vence_en: string;
  expira_en: string;
  revocada_en: string | null;
}

export interface IngresoSimulado {
  id: number;
  vehiculo_id: number;
  tipo: 'TAXI' | 'INDRIVE';
  fecha: string;
  valor: number;
  cuota_referencia: number | null;
  motivo: string | null;
  nota: string | null;
  // Sin él, cuenta como registrado cuando ya existía el ahorro automático.
  creado_en?: string;
}

export interface CategoriaSimulada {
  id: number;
  usuario_id: number;
  nombre: string;
  activo: boolean;
  es_ahorro_prima?: boolean;
}

export interface GastoSimulado {
  id: number;
  vehiculo_id: number;
  categoria_id: number;
  fecha: string;
  valor: number;
  descripcion: string;
  // El ingreso que creó este gasto como ahorro para la prima.
  ingreso_id?: number | null;
}

export interface DocumentoSimulado {
  id: number;
  vehiculo_id: number;
  tipo: 'SOAT' | 'TECNOMECANICA';
  nombre: string;
  vencimiento: string;
}

// Cuántos ingresos, gastos y documentos tiene cada vehículo, por su id.
export type RegistrosSimulados = Record<number, { ingresos: number; gastos: number; documentos: number }>;

const CAMPOS_EDITABLES = ['placa', 'marca', 'modelo', 'tipo', 'habilitado_indrive', 'conductor', 'cuota_diaria'];
const CAMPOS_AL_CREAR = ['usuario_id', ...CAMPOS_EDITABLES];
const CAMPOS_AL_CAMBIAR = [...CAMPOS_EDITABLES, 'activo'];

// Como responde Hasura cuando PostgreSQL rechaza un dato (ver hasura.service.ts).
function rechazo(restriccion: string): HasuraError {
  return new HasuraError(
    'GRAPHQL',
    'Hasura rechazó la consulta (código: constraint-violation).',
    ['constraint-violation'],
    [restriccion],
  );
}

function camposDesconocidos(objeto: Record<string, unknown>, permitidos: string[]): void {
  const extra = Object.keys(objeto).filter((campo) => !permitidos.includes(campo));
  if (extra.length > 0) {
    throw new HasuraError('GRAPHQL', 'Hasura rechazó la consulta (código: validation-failed).', ['validation-failed']);
  }
}

type Filtro = {
  token_hash?: { _eq: string };
  familia?: { _eq: string };
  revocada_en?: { _is_null: boolean };
};

export class HasuraSimulado {
  sesiones: SesionSimulada[] = [];
  consultas: string[] = [];
  ingresos: IngresoSimulado[] = [];
  categorias: CategoriaSimulada[] = [];
  gastos: GastoSimulado[] = [];
  documentos: DocumentoSimulado[] = [];

  constructor(
    readonly usuarios: UsuarioSimulado[],
    readonly vehiculos: VehiculoSimulado[],
    readonly registros: RegistrosSimulados = {},
  ) {}

  request<T>(query: string, variables: Record<string, any> = {}): Promise<T> {
    const operacion = /^(?:query|mutation)\s+(\w+)/.exec(query.trim())?.[1] ?? '';
    this.consultas.push(operacion);
    try {
      return Promise.resolve(this.responder(operacion, variables) as T);
    } catch (error) {
      return Promise.reject(error as Error);
    }
  }

  private exigirVehiculoActivo(vehiculoId: number): void {
    if (this.vehiculos.find((x) => x.id === vehiculoId)?.activo === false) throw rechazo('vehiculo_activo_al_registrar');
  }

  private responder(operacion: string, v: Record<string, any>): unknown {
    switch (operacion) {
      case 'CuentaPorCorreo':
        return { usuarios: this.usuarios.filter((u) => u.correo === v.correo).map((u) => ({ ...u })) };
      case 'Perfil': {
        const u = this.usuarios.find((x) => x.id === v.id);
        return { usuarios_by_pk: u ? { nombre: u.nombre, correo: u.correo, activo: u.activo } : null };
      }
      case 'CuentaActiva': {
        const u = this.usuarios.find((x) => x.id === v.id);
        return { usuarios_by_pk: u ? { activo: u.activo } : null };
      }
      case 'CrearSesion': {
        const s = v.sesion as Omit<SesionSimulada, 'id' | 'revocada_en'>;
        if (this.sesiones.some((x) => x.token_hash === s.token_hash)) {
          throw rechazo('sesiones_token_hash_key');
        }
        if (Date.parse(s.expira_en) > Date.parse(s.familia_vence_en)) {
          throw new Error('expira_en después del límite total');
        }
        const id = this.sesiones.length + 1;
        this.sesiones.push({ ...s, id, revocada_en: null });
        return { insert_sesiones_one: { id } };
      }
      case 'SesionPorToken':
        return {
          sesiones: this.filtrar(v.filtro as Filtro).map((s) => {
            const u = this.usuarios.find((x) => x.id === s.usuario_id)!;
            return { ...s, usuario: { nombre: u.nombre, correo: u.correo, activo: u.activo } };
          }),
        };
      // Como Hasura: las dos mutaciones en una transacción. Si crear falla, el
      // token anterior no queda marcado.
      case 'RotarSesion': {
        const antes = this.sesiones.map((x) => ({ ...x }));
        const { update_sesiones } = this.responder('RevocarSesiones', v) as { update_sesiones: { affected_rows: number } };
        try {
          const { insert_sesiones_one } = this.responder('CrearSesion', v) as { insert_sesiones_one: { id: number } };
          return { update_sesiones, insert_sesiones_one };
        } catch (error) {
          this.sesiones = antes;
          throw error;
        }
      }
      case 'RevocarSesiones': {
        const afectadas = this.filtrar(v.filtro as Filtro);
        for (const s of afectadas) s.revocada_en = v.cambios.revocada_en as string;
        return { update_sesiones: { affected_rows: afectadas.length } };
      }
      case 'FlotaDeLaCuenta':
        return {
          vehiculos: this.vehiculos
            .filter((x) => x.usuario_id === v.usuarioId)
            .sort((a, b) => Number(b.activo) - Number(a.activo) || a.placa.localeCompare(b.placa))
            .map(sinCuenta),
        };
      case 'VehiculoDeLaCuenta':
        return {
          vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).map((x) => {
            const r = this.registros[x.id] ?? { ingresos: 0, gastos: 0, documentos: 0 };
            return {
              ...sinCuenta(x),
              ingresos_aggregate: { aggregate: { count: r.ingresos } },
              gastos_aggregate: { aggregate: { count: r.gastos } },
              documentos_aggregate: { aggregate: { count: r.documentos } },
            };
          }),
        };
      case 'CrearVehiculo': {
        camposDesconocidos(v.vehiculo, CAMPOS_AL_CREAR);
        const id = Math.max(0, ...this.vehiculos.map((x) => x.id)) + 1;
        const nuevo = this.revisar({ habilitado_indrive: false, conductor: null, cuota_diaria: null, ...v.vehiculo, id, activo: true });
        this.vehiculos.push(nuevo);
        return { insert_vehiculos_one: sinCuenta(nuevo) };
      }
      case 'ActualizarVehiculo': {
        camposDesconocidos(v.cambios, CAMPOS_AL_CAMBIAR);
        const afectados = this.deLaCuenta(v.id as number, v.usuarioId as number);
        const cambiados = afectados.map((x) => this.revisar({ ...x, ...v.cambios }));
        for (const x of cambiados) {
          if (this.ingresos.some((i) => i.vehiculo_id === x.id && !correspondeAlTipo(i.tipo, x))) throw rechazo('tipo_con_ingresos');
        }
        cambiados.forEach((x) => Object.assign(this.vehiculos.find((y) => y.id === x.id)!, x));
        return { update_vehiculos: { affected_rows: cambiados.length, returning: cambiados.map(sinCuenta) } };
      }
      case 'EliminarVehiculo': {
        const afectados = this.deLaCuenta(v.id as number, v.usuarioId as number);
        for (const x of afectados) {
          const r = this.registros[x.id];
          if (r?.ingresos) throw rechazo('ingresos_vehiculo_id_fkey');
          if (r?.gastos) throw rechazo('gastos_vehiculo_id_fkey');
          if (r?.documentos) throw rechazo('documentos_vehiculo_id_fkey');
        }
        this.vehiculos.splice(0, this.vehiculos.length, ...this.vehiculos.filter((x) => !afectados.includes(x)));
        return { delete_vehiculos: { affected_rows: afectados.length } };
      }
      case 'VehiculoParaIngreso':
        return { vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).map(({ usuario_id: _cuenta, ...vehiculo }) => ({
          id: vehiculo.id, activo: vehiculo.activo, tipo: vehiculo.tipo,
          habilitado_indrive: vehiculo.habilitado_indrive, cuota_diaria: vehiculo.cuota_diaria,
        })) };
      case 'CrearIngreso': {
        // Como Hasura: el ingreso y su ahorro, en una transacción.
        const { gastos, ...ingreso } = v.ingreso as Omit<IngresoSimulado, 'id'> & { gastos?: { data: Array<Omit<GastoSimulado, 'id'>> } };
        camposDesconocidos(ingreso, ['vehiculo_id', 'tipo', 'fecha', 'valor', 'cuota_referencia', 'motivo', 'nota']);
        this.exigirVehiculoActivo(ingreso.vehiculo_id);
        const delIngreso = this.vehiculos.find((x) => x.id === ingreso.vehiculo_id);
        if (delIngreso && !correspondeAlTipo(ingreso.tipo, delIngreso)) throw rechazo('ingreso_segun_tipo_de_vehiculo');
        if (this.ingresos.some((x) => x.vehiculo_id === ingreso.vehiculo_id && x.fecha === ingreso.fecha)) {
          throw rechazo('ingresos_vehiculo_id_fecha_key');
        }
        const nuevo = { ...ingreso, id: Math.max(0, ...this.ingresos.map((x) => x.id)) + 1 };
        this.ingresos.push(nuevo);
        const registros = this.registros[nuevo.vehiculo_id] ?? { ingresos: 0, gastos: 0, documentos: 0 };
        this.registros[nuevo.vehiculo_id] = { ...registros, ingresos: registros.ingresos + 1 };
        try {
          this.insertarAhorro((gastos?.data ?? []).map((x) => ({ ...x, ingreso_id: nuevo.id })));
        } catch (error) {
          this.ingresos.pop();
          this.registros[nuevo.vehiculo_id] = registros;
          throw error;
        }
        return { insert_ingresos_one: { ...nuevo } };
      }
      case 'IngresosDelVehiculo': {
        const vehiculos = this.deLaCuenta(v.id as number, v.usuarioId as number);
        return { vehiculos: vehiculos.map((vehiculo) => ({
          ingresos: this.ingresos.filter((x) => x.vehiculo_id === vehiculo.id).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id)
            .map((x) => this.conAhorro(x)),
        })) };
      }
      case 'IngresoDeLaCuenta':
        return { ingresos: this.ingresosDeLaCuenta(v.id as number, v.usuarioId as number).map((x) => {
          const vehiculo = this.vehiculos.find((y) => y.id === x.vehiculo_id)!;
          return { ...this.conAhorro(x), creado_en: x.creado_en ?? '2026-12-28T12:00:00+00:00', vehiculo: { id: vehiculo.id, placa: vehiculo.placa, tipo: vehiculo.tipo, activo: vehiculo.activo } };
        }) };
      case 'AhorroDelDia': {
        const esAhorro = (x: CategoriaSimulada) => x.usuario_id === v.usuarioId && x.es_ahorro_prima === true;
        return {
          categorias_gasto: this.categorias.filter((x) => esAhorro(x) && x.activo).map(({ id }) => ({ id })),
          gastos: this.gastos
            .filter((x) => x.vehiculo_id === v.vehiculoId && x.fecha === v.fecha && this.categorias.some((y) => y.id === x.categoria_id && esAhorro(y)))
            .map(({ id }) => ({ id })),
        };
      }
      case 'ActualizarIngreso': {
        camposDesconocidos(v.cambios, ['fecha', 'valor', 'motivo', 'nota']);
        const afectados = this.ingresosDeLaCuenta(v.id as number, v.usuarioId as number);
        const cambiados = afectados.map((x) => this.revisarIngreso({ ...x, ...v.cambios }));
        // Primero el ahorro que se crea, lo único que puede fallar: así, como en una
        // transacción, un rechazo no cambia nada.
        this.insertarAhorro(v.ahorro as Array<Omit<GastoSimulado, 'id'>>);
        cambiados.forEach((x) => Object.assign(this.ingresos.find((y) => y.id === x.id)!, x));
        if (v.quitarAhorro) afectados.forEach((x) => this.quitarAhorro(x.id));
        for (const g of this.gastos) if (afectados.some((x) => x.id === g.ingreso_id)) g.fecha = v.fecha as string;
        return { update_ingresos: { returning: cambiados.map((x) => ({ ...x })) } };
      }
      case 'EliminarIngreso': {
        const afectados = this.ingresosDeLaCuenta(v.id as number, v.usuarioId as number);
        for (const x of afectados) {
          const r = this.registros[x.vehiculo_id];
          if (r) this.registros[x.vehiculo_id] = { ...r, ingresos: r.ingresos - 1 };
          // gastos_ingreso_id_fkey: on delete cascade.
          this.quitarAhorro(x.id);
        }
        this.ingresos.splice(0, this.ingresos.length, ...this.ingresos.filter((x) => !afectados.includes(x)));
        return { delete_ingresos: { affected_rows: afectados.length } };
      }
      case 'CategoriasDeLaCuenta':
        return { categorias_gasto: this.categorias
          .filter((x) => x.usuario_id === v.usuarioId)
          .sort((a, b) => a.nombre.localeCompare(b.nombre) || a.id - b.id)
          .map(categoriaSinCuenta) };
      case 'CategoriaDeLaCuenta':
        return { categorias_gasto: this.categoriasDeLaCuenta(v.id as number, v.usuarioId as number).map(categoriaSinCuenta) };
      case 'CrearCategoria': {
        camposDesconocidos(v.categoria, ['usuario_id', 'nombre']);
        const nueva = this.revisarCategoria({ ...v.categoria, id: Math.max(0, ...this.categorias.map((x) => x.id)) + 1, activo: true });
        this.categorias.push(nueva);
        return { insert_categorias_gasto_one: categoriaSinCuenta(nueva) };
      }
      case 'ActualizarCategoria': {
        camposDesconocidos(v.cambios, ['nombre', 'activo']);
        const cambiadas = this.categoriasDeLaCuenta(v.id as number, v.usuarioId as number).map((x) => this.revisarCategoria({ ...x, ...v.cambios }));
        cambiadas.forEach((x) => Object.assign(this.categorias.find((y) => y.id === x.id)!, x));
        return { update_categorias_gasto: { returning: cambiadas.map(categoriaSinCuenta) } };
      }
      case 'VehiculoParaGasto':
        return { vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).map((x) => ({ id: x.id, activo: x.activo })) };
      case 'CrearGasto': {
        camposDesconocidos(v.gasto, ['vehiculo_id', 'categoria_id', 'fecha', 'valor', 'descripcion']);
        this.exigirVehiculoActivo(v.gasto.vehiculo_id as number);
        const nuevo = this.revisarGasto({ ...v.gasto, id: Math.max(0, ...this.gastos.map((x) => x.id)) + 1 });
        this.gastos.push(nuevo);
        const registros = this.registros[nuevo.vehiculo_id] ?? { ingresos: 0, gastos: 0, documentos: 0 };
        this.registros[nuevo.vehiculo_id] = { ...registros, gastos: registros.gastos + 1 };
        return { insert_gastos_one: this.conCategoria(nuevo) };
      }
      case 'GastosDelVehiculo':
        return { vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).map((vehiculo) => ({
          gastos: this.gastos.filter((x) => x.vehiculo_id === vehiculo.id)
            .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id)
            .map((x) => this.conCategoria(x)),
        })) };
      case 'GastoDeLaCuenta':
        return { gastos: this.gastosDeLaCuenta(v.id as number, v.usuarioId as number).map((x) => {
          const vehiculo = this.vehiculos.find((y) => y.id === x.vehiculo_id)!;
          return { ...this.conCategoria(x), vehiculo: { id: vehiculo.id, placa: vehiculo.placa, tipo: vehiculo.tipo, activo: vehiculo.activo } };
        }) };
      case 'ActualizarGasto': {
        camposDesconocidos(v.cambios, ['categoria_id', 'fecha', 'valor', 'descripcion']);
        const cambiados = this.gastosDeLaCuenta(v.id as number, v.usuarioId as number).map((x) => this.revisarGasto({ ...x, ...v.cambios }));
        cambiados.forEach((x) => Object.assign(this.gastos.find((y) => y.id === x.id)!, x));
        return { update_gastos: { returning: cambiados.map((x) => this.conCategoria(x)) } };
      }
      case 'EliminarGasto': {
        const afectados = this.gastosDeLaCuenta(v.id as number, v.usuarioId as number).filter((x) => x.ingreso_id == null);
        for (const x of afectados) {
          const r = this.registros[x.vehiculo_id];
          if (r) this.registros[x.vehiculo_id] = { ...r, gastos: r.gastos - 1 };
        }
        this.gastos.splice(0, this.gastos.length, ...this.gastos.filter((x) => !afectados.includes(x)));
        return { delete_gastos: { affected_rows: afectados.length } };
      }
      case 'VehiculoParaDocumento':
        return { vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).map((x) => ({
          id: x.id, activo: x.activo, documentos: this.documentosDelVehiculo(x.id).map(({ id, tipo, vencimiento }) => ({ id, tipo, vencimiento })),
        })) };
      case 'CrearDocumento': {
        camposDesconocidos(v.documento, ['vehiculo_id', 'tipo', 'nombre', 'vencimiento']);
        this.exigirVehiculoActivo(v.documento.vehiculo_id as number);
        const nuevo = revisarDocumento({ ...v.documento, id: Math.max(0, ...this.documentos.map((x) => x.id)) + 1 });
        this.documentos.push(nuevo);
        const registros = this.registros[nuevo.vehiculo_id] ?? { ingresos: 0, gastos: 0, documentos: 0 };
        this.registros[nuevo.vehiculo_id] = { ...registros, documentos: registros.documentos + 1 };
        return { insert_documentos_one: { ...nuevo } };
      }
      case 'DocumentosDelVehiculo':
        return { vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).map((vehiculo) => ({
          documentos: this.documentosDelVehiculo(vehiculo.id).sort((a, b) => b.vencimiento.localeCompare(a.vencimiento) || b.id - a.id),
        })) };
      case 'DocumentoDeLaCuenta':
        return { documentos: this.documentosDeLaCuenta(v.id as number, v.usuarioId as number).map((x) => {
          const vehiculo = this.vehiculos.find((y) => y.id === x.vehiculo_id)!;
          return { ...x, vehiculo: {
            id: vehiculo.id, placa: vehiculo.placa, tipo: vehiculo.tipo, activo: vehiculo.activo,
            documentos: this.documentosDelVehiculo(vehiculo.id).map(({ id, tipo, vencimiento }) => ({ id, tipo, vencimiento })),
          } };
        }) };
      case 'ActualizarDocumento': {
        camposDesconocidos(v.cambios, ['tipo', 'nombre', 'vencimiento']);
        const cambiados = this.documentosDeLaCuenta(v.id as number, v.usuarioId as number).map((x) => revisarDocumento({ ...x, ...v.cambios }));
        cambiados.forEach((x) => Object.assign(this.documentos.find((y) => y.id === x.id)!, x));
        return { update_documentos: { returning: cambiados.map((x) => ({ ...x })) } };
      }
      case 'EliminarDocumento': {
        const afectados = this.documentosDeLaCuenta(v.id as number, v.usuarioId as number);
        for (const x of afectados) {
          const r = this.registros[x.vehiculo_id];
          if (r) this.registros[x.vehiculo_id] = { ...r, documentos: r.documentos - 1 };
        }
        this.documentos.splice(0, this.documentos.length, ...this.documentos.filter((x) => !afectados.includes(x)));
        return { delete_documentos: { affected_rows: afectados.length } };
      }
      case 'DocumentosDeLaFlota':
        return { vehiculos: this.vehiculos
          .filter((x) => x.usuario_id === v.usuarioId && x.activo)
          .map((x) => ({ id: x.id, placa: x.placa, documentos: this.documentosDelVehiculo(x.id) })) };
      case 'TotalesDelMes': {
        // Como PostgreSQL: la suma de ninguna fila es null, no 0; el conteo sí es 0.
        const delMes = (x: { vehiculo_id: number; fecha: string }) => x.fecha >= v.desde && x.fecha < v.hasta;
        const sumar = (filas: { valor: number }[]) => ({ aggregate: { count: filas.length, sum: { valor: filas.length ? filas.reduce((t, x) => t + x.valor, 0) : null } } });
        return { vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).map((vehiculo) => ({
          ingresos_aggregate: sumar(this.ingresos.filter((x) => x.vehiculo_id === vehiculo.id && delMes(x))),
          gastos_aggregate: sumar(this.gastos.filter((x) => x.vehiculo_id === vehiculo.id && delMes(x))),
        })) };
      }
      case 'AhorroPorSemestre': {
        const ahorrado = (vehiculoId: number, desde: string, hasta: string) => {
          const filas = this.gastos.filter((x) => x.vehiculo_id === vehiculoId && x.fecha >= desde && x.fecha < hasta
            && this.categorias.some((y) => y.id === x.categoria_id && y.es_ahorro_prima === true));
          return { aggregate: { count: new Set(filas.map((x) => x.fecha)).size, sum: { valor: filas.length ? filas.reduce((t, x) => t + x.valor, 0) : null } } };
        };
        return { vehiculos: this.deLaCuenta(v.id as number, v.usuarioId as number).filter((x) => x.tipo === 'TAXI').map((x) => ({
          actual: ahorrado(x.id, v.desde as string, v.hasta as string),
          anterior: ahorrado(x.id, v.desdeAnterior as string, v.desde as string),
        })) };
      }
      default:
        throw new Error(`Consulta no simulada: ${operacion}`);
    }
  }

  private deLaCuenta(id: number, usuarioId: number): VehiculoSimulado[] {
    return this.vehiculos.filter((x) => x.id === id && x.usuario_id === usuarioId);
  }

  private ingresosDeLaCuenta(id: number, usuarioId: number): IngresoSimulado[] {
    return this.ingresos.filter((x) => x.id === id && this.deLaCuenta(x.vehiculo_id, usuarioId).length > 0);
  }

  // El ingreso con los gastos que creó, como la relación ingresos.gastos de la metadata.
  private conAhorro(x: IngresoSimulado) {
    return { ...x, gastos: this.gastos.filter((g) => g.ingreso_id === x.id).map(({ valor }) => ({ valor })) };
  }

  // Los gastos que crea un ingreso, con las reglas de la tabla.
  private insertarAhorro(ahorro: Array<Omit<GastoSimulado, 'id'>>): void {
    for (const x of ahorro) {
      camposDesconocidos(x, ['vehiculo_id', 'categoria_id', 'fecha', 'valor', 'descripcion', 'ingreso_id']);
      this.exigirVehiculoActivo(x.vehiculo_id);
      if (this.gastos.some((y) => y.ingreso_id === x.ingreso_id)) throw rechazo('gastos_ingreso_id_key');
      if (!this.ingresos.some((y) => y.id === x.ingreso_id)) throw rechazo('gastos_ingreso_id_fkey');
      this.gastos.push(this.revisarGasto({ ...x, id: Math.max(0, ...this.gastos.map((y) => y.id)) + 1 }));
      const registros = this.registros[x.vehiculo_id] ?? { ingresos: 0, gastos: 0, documentos: 0 };
      this.registros[x.vehiculo_id] = { ...registros, gastos: registros.gastos + 1 };
    }
  }

  private quitarAhorro(ingresoId: number): void {
    const ahorro = this.gastos.find((x) => x.ingreso_id === ingresoId);
    if (!ahorro) return;
    this.gastos.splice(this.gastos.indexOf(ahorro), 1);
    const r = this.registros[ahorro.vehiculo_id];
    if (r) this.registros[ahorro.vehiculo_id] = { ...r, gastos: r.gastos - 1 };
  }

  private categoriasDeLaCuenta(id: number, usuarioId: number): CategoriaSimulada[] {
    return this.categorias.filter((x) => x.id === id && x.usuario_id === usuarioId);
  }

  private gastosDeLaCuenta(id: number, usuarioId: number): GastoSimulado[] {
    return this.gastos.filter((x) => x.id === id && this.deLaCuenta(x.vehiculo_id, usuarioId).length > 0);
  }

  private documentosDelVehiculo(vehiculoId: number): DocumentoSimulado[] {
    return this.documentos.filter((x) => x.vehiculo_id === vehiculoId).map((x) => ({ ...x }));
  }

  private documentosDeLaCuenta(id: number, usuarioId: number): DocumentoSimulado[] {
    return this.documentos.filter((x) => x.id === id && this.deLaCuenta(x.vehiculo_id, usuarioId).length > 0);
  }

  // El gasto con su categoría, como la relación gastos.categoria de la metadata.
  private conCategoria(x: GastoSimulado) {
    return { ...x, ingreso_id: x.ingreso_id ?? null, categoria: categoriaDelGasto(this.categorias.find((y) => y.id === x.categoria_id)!) };
  }

  // El índice único categorias_gasto_usuario_nombre_key: (usuario_id, lower(nombre)).
  private revisarCategoria(x: CategoriaSimulada): CategoriaSimulada {
    if (this.categorias.some((y) => y.id !== x.id && y.usuario_id === x.usuario_id && y.nombre.toLowerCase() === x.nombre.toLowerCase())) {
      throw rechazo('categorias_gasto_usuario_nombre_key');
    }
    return x;
  }

  // Las restricciones de la tabla gastos, con sus nombres reales.
  private revisarGasto(x: GastoSimulado): GastoSimulado {
    if (!(x.valor > 0)) throw rechazo('gastos_valor_check');
    if (!this.categorias.some((y) => y.id === x.categoria_id)) throw rechazo('gastos_categoria_id_fkey');
    return x;
  }

  // Las restricciones de la tabla ingresos que puede romper un cambio, con sus
  // nombres reales: una fecha por vehículo y el motivo del taxi.
  private revisarIngreso(x: IngresoSimulado): IngresoSimulado {
    if (this.ingresos.some((y) => y.id !== x.id && y.vehiculo_id === x.vehiculo_id && y.fecha === x.fecha)) {
      throw rechazo('ingresos_vehiculo_id_fecha_key');
    }
    if (x.valor < 0) throw rechazo('ingresos_valor_check');
    if (x.tipo === 'TAXI' && x.valor !== x.cuota_referencia && !x.motivo?.trim()) throw rechazo('ingresos_check1');
    return x;
  }

  // Las restricciones de la tabla vehiculos, con sus nombres reales.
  private revisar(x: VehiculoSimulado): VehiculoSimulado {
    if (this.vehiculos.some((y) => y.id !== x.id && y.usuario_id === x.usuario_id && y.placa === x.placa)) {
      throw rechazo('vehiculos_usuario_id_placa_key');
    }
    if (x.placa !== x.placa.toUpperCase()) throw rechazo('vehiculos_placa_check');
    if (x.tipo !== 'PARTICULAR' && x.habilitado_indrive) throw rechazo('vehiculos_check');
    if (x.tipo !== 'TAXI' && x.conductor !== null) throw rechazo('vehiculos_check1');
    if ((x.tipo === 'TAXI') !== (x.cuota_diaria !== null)) throw rechazo('vehiculos_check2');
    return x;
  }

  private filtrar(filtro: Filtro): SesionSimulada[] {
    return this.sesiones.filter(
      (s) =>
        (!filtro.token_hash || s.token_hash === filtro.token_hash._eq) &&
        (!filtro.familia || s.familia === filtro.familia._eq) &&
        (!filtro.revocada_en || (s.revocada_en === null) === filtro.revocada_en._is_null),
    );
  }
}

// Las reglas de la migración reglas_concurrencia (sesión 18).
function correspondeAlTipo(tipo: string, vehiculo: Pick<VehiculoSimulado, 'tipo' | 'habilitado_indrive'>): boolean {
  return (tipo === 'TAXI' && vehiculo.tipo === 'TAXI')
    || (tipo === 'INDRIVE' && vehiculo.tipo === 'PARTICULAR' && vehiculo.habilitado_indrive);
}

function sinCuenta({ usuario_id: _cuenta, ...vehiculo }: VehiculoSimulado) {
  return vehiculo;
}

// La restricción de la columna tipo de documentos, con su nombre real.
function revisarDocumento(x: DocumentoSimulado): DocumentoSimulado {
  if (x.tipo !== 'SOAT' && x.tipo !== 'TECNOMECANICA') throw rechazo('documentos_tipo_check');
  return x;
}

function categoriaSinCuenta({ usuario_id: _cuenta, es_ahorro_prima = false, ...categoria }: CategoriaSimulada) {
  return { ...categoria, es_ahorro_prima };
}

// Como la piden los gastos: sin la marca del ahorro.
function categoriaDelGasto({ id, nombre, activo }: CategoriaSimulada) {
  return { id, nombre, activo };
}
