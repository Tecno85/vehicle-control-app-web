import type { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request, { type Test as Peticion } from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { mesActual } from './../src/common/fechas.js';
import { configureApp, WEB_APP_ORIGIN } from './../src/configure-app.js';
import { HasuraService } from './../src/hasura/hasura.service.js';
import { HasuraSimulado, type CategoriaSimulada, type UsuarioSimulado, type VehiculoSimulado } from './hasura-simulado.js';

// El acceso tiene su propia e2e (acceso.e2e-spec.ts): aquí cada cuenta usa un
// token de acceso firmado con el secreto de la prueba.
const SECRETO = 'secreto-solo-para-pruebas-e2e-de-vehiculos-01';

function usuarios(): UsuarioSimulado[] {
  return [
    { id: 1, nombre: 'Titular de prueba', correo: 'titular@ejemplo.test', activo: true, contrasena_hash: 'sin-contrasena' },
    { id: 2, nombre: 'Segunda titular de prueba', correo: 'segunda.prueba@example.com', activo: true, contrasena_hash: 'sin-contrasena' },
  ];
}

function vehiculos(): VehiculoSimulado[] {
  const base = { marca: 'Vehículo de ejemplo', activo: true };
  return [
    { ...base, id: 1, usuario_id: 1, placa: 'XYZ789', modelo: 'Taxi', tipo: 'TAXI', habilitado_indrive: false, conductor: 'Conductor de ejemplo', cuota_diaria: 60000 },
    { ...base, id: 2, usuario_id: 1, placa: 'ABC123', modelo: 'Particular', tipo: 'PARTICULAR', habilitado_indrive: false, conductor: null, cuota_diaria: null },
    { ...base, id: 3, usuario_id: 2, placa: 'KLM456', modelo: 'Particular', tipo: 'PARTICULAR', habilitado_indrive: true, conductor: null, cuota_diaria: null },
  ];
}

// Las cinco categorías iniciales en la primera cuenta y una en la segunda.
function categorias(): CategoriaSimulada[] {
  const nombres = ['Combustible', 'Lavado', 'Mantenimiento', 'Repuestos', 'Ahorro prima conductor'];
  return [
    ...nombres.map((nombre, i) => ({ id: i + 1, usuario_id: 1, nombre, activo: true })),
    { id: 6, usuario_id: 2, nombre: 'Combustible', activo: true },
  ];
}

const TAXI_NUEVO = { placa: ' tlv 144 ', marca: 'Marca de ejemplo', modelo: '2014', tipo: 'TAXI', cuota_diaria: 70000, conductor: 'Conductor de prueba' };

describe('vehículos (e2e)', () => {
  let app: INestApplication<App>;
  let hasura: HasuraSimulado;
  const jwt = new JwtService();
  const token = (cuenta: 1 | 2) => jwt.sign({ sub: String(cuenta) }, { secret: SECRETO, expiresIn: 60 });

  beforeEach(async () => {
    vi.stubEnv('JWT_SECRET', SECRETO);
    vi.stubEnv('HASURA_GRAPHQL_URL', '');
    vi.stubEnv('HASURA_ADMIN_SECRET', '');
    // XYZ789 tiene un ingreso, un gasto y un documento; ABC123 y KLM456, ninguno.
    hasura = new HasuraSimulado(usuarios(), vehiculos(), { 1: { ingresos: 1, gastos: 1, documentos: 1 } });
    hasura.categorias = categorias();
    hasura.documentos = [{ id: 1, vehiculo_id: 1, tipo: 'SOAT', nombre: 'SOAT de ejemplo', vencimiento: '2027-01-15' }];
    const modulo = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(HasuraService)
      .useValue(hasura)
      .compile();
    app = modulo.createNestApplication({ logger: false });
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
    vi.unstubAllEnvs();
  });

  // Los encabezados que pone el navegador desde la web-app.
  const desdeLaWeb = (peticion: Peticion, cuenta: 1 | 2 | null = 1) => {
    const conOrigen = peticion.set('Origin', WEB_APP_ORIGIN).set('Sec-Fetch-Site', 'same-site');
    return cuenta === null ? conOrigen : conOrigen.set('Authorization', `Bearer ${token(cuenta)}`);
  };
  const servidor = () => request(app.getHttpServer());
  const ver = (id: number | string, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get(`/api/vehiculos/${id}`), cuenta);
  const listar = (cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get('/api/vehiculos'), cuenta);
  const crear = (body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().post('/api/vehiculos'), cuenta).send(body);
  const editar = (id: number, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().patch(`/api/vehiculos/${id}`), cuenta).send(body);
  const eliminar = (id: number, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().delete(`/api/vehiculos/${id}`), cuenta);
  const ingresos = (id: number, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get(`/api/vehiculos/${id}/ingresos`), cuenta);
  const registrarIngreso = (id: number, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().post(`/api/vehiculos/${id}/ingresos`), cuenta).send(body);
  const verIngreso = (id: number | string, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get(`/api/ingresos/${id}`), cuenta);
  const editarIngreso = (id: number | string, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().patch(`/api/ingresos/${id}`), cuenta).send(body);
  const eliminarIngreso = (id: number | string, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().delete(`/api/ingresos/${id}`), cuenta);
  const verCategorias = (cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get('/api/categorias'), cuenta);
  const crearCategoria = (body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().post('/api/categorias'), cuenta).send(body);
  const editarCategoria = (id: number | string, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().patch(`/api/categorias/${id}`), cuenta).send(body);
  const gastos = (id: number, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get(`/api/vehiculos/${id}/gastos`), cuenta);
  const registrarGasto = (id: number, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().post(`/api/vehiculos/${id}/gastos`), cuenta).send(body);
  const verGasto = (id: number | string, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get(`/api/gastos/${id}`), cuenta);
  const editarGasto = (id: number | string, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().patch(`/api/gastos/${id}`), cuenta).send(body);
  const eliminarGasto = (id: number | string, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().delete(`/api/gastos/${id}`), cuenta);
  const documentos = (id: number, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get(`/api/vehiculos/${id}/documentos`), cuenta);
  const registrarDocumento = (id: number, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().post(`/api/vehiculos/${id}/documentos`), cuenta).send(body);
  const verDocumento = (id: number | string, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().get(`/api/documentos/${id}`), cuenta);
  const editarDocumento = (id: number | string, body: object, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().patch(`/api/documentos/${id}`), cuenta).send(body);
  const eliminarDocumento = (id: number | string, cuenta: 1 | 2 = 1) => desdeLaWeb(servidor().delete(`/api/documentos/${id}`), cuenta);
  const totales = async (id: number, mes: string) => (await desdeLaWeb(servidor().get(`/api/vehiculos/${id}?mes=${mes}`))).body.totales;
  const placas = async (cuenta: 1 | 2 = 1) => ((await listar(cuenta)).body.vehiculos as { placa: string }[]).map((v) => v.placa);

  it('recorrido completo: crear 201, listar, ver, editar 200, eliminar 204 y después ver 404', async () => {
    const creado = await crear(TAXI_NUEVO);
    expect(creado.status).toBe(201);
    expect(creado.body).toEqual({
      id: 4, placa: 'TLV144', marca: 'Marca de ejemplo', modelo: '2014', tipo: 'TAXI',
      habilitado_indrive: false, conductor: 'Conductor de prueba', cuota_diaria: 70000, activo: true,
    });

    const flota = await listar();
    expect(flota.status).toBe(200);
    expect(flota.body.vehiculos.map((v: { placa: string }) => v.placa)).toEqual(['ABC123', 'TLV144', 'XYZ789']);
    expect(flota.body.conteos).toEqual({ vehiculos: 3, taxis: 2, particulares: 1 });

    const visto = await ver(4);
    expect(visto.status).toBe(200);
    expect(visto.body).toEqual({
      ...creado.body,
      registros: { ingresos: 0, gastos: 0, documentos: 0 },
      totales: { mes: mesActual(), ingresos: 0, gastos: 0, neto: 0, registros: { ingresos: 0, gastos: 0 } },
      ahorro_prima: expect.objectContaining({ valor: 0, dias: 0 }),
      documentos: { SOAT: null, TECNOMECANICA: null },
    });

    const editado = await editar(4, { cuota_diaria: 75000, conductor: '' });
    expect(editado.status).toBe(200);
    expect(editado.body).toMatchObject({ placa: 'TLV144', cuota_diaria: 75000, conductor: null });

    const eliminado = await eliminar(4);
    expect(eliminado.status).toBe(204);
    expect(eliminado.text).toBe('');
    expect((await ver(4)).body).toEqual({ codigo: 'VEHICULO_NO_ENCONTRADO', mensaje: 'No encontramos ese vehículo en tu cuenta.' });
    expect(await placas()).toEqual(['ABC123', 'XYZ789']);
  });

  it('registra un ingreso de taxi, conserva su cuota y no permite repetir la fecha', async () => {
    const creado = await registrarIngreso(1, { fecha: '2026-11-25', valor: 40000, motivo: 'Recibió menos por reparación.' });
    expect(creado.status).toBe(201);
    expect(creado.body).toMatchObject({ vehiculo_id: 1, tipo: 'TAXI', fecha: '2026-11-25', valor: 40000, cuota_referencia: 60000, motivo: 'Recibió menos por reparación.' });
    expect((await ver(1)).body.registros.ingresos).toBe(2);

    const duplicado = await registrarIngreso(1, { fecha: '2026-11-25', valor: 60000 });
    expect(duplicado.status).toBe(409);
    expect(duplicado.body).toEqual({ codigo: 'INGRESO_DUPLICADO', mensaje: 'Ya existe un ingreso para ese vehículo y esa fecha.' });
    expect((await ingresos(1)).body).toHaveLength(1);
  });

  it('aplica las reglas de taxi, inDrive, vehículo inactivo y cuenta ajena', async () => {
    await expect(registrarIngreso(1, { fecha: '2026-11-25', valor: 0 })).resolves.toMatchObject({ status: 422, body: { codigo: 'MOTIVO_REQUERIDO' } });
    await expect(registrarIngreso(2, { fecha: '2026-11-25', valor: 10000 })).resolves.toMatchObject({ status: 422, body: { codigo: 'VEHICULO_SIN_INDRIVE' } });
    await expect(registrarIngreso(3, { fecha: '2026-11-25', valor: 10000 }, 1)).resolves.toMatchObject({ status: 404, body: { codigo: 'VEHICULO_NO_ENCONTRADO' } });
    // Antes de la sesión 15, la lista respondía 503 con un vehículo de otra cuenta.
    await expect(ingresos(3, 1)).resolves.toMatchObject({ status: 404, body: { codigo: 'VEHICULO_NO_ENCONTRADO' } });
    await expect(ingresos(999, 1)).resolves.toMatchObject({ status: 404, body: { codigo: 'VEHICULO_NO_ENCONTRADO' } });
    await expect(registrarIngreso(1, { fecha: '2099-01-01', valor: 60000 })).resolves.toMatchObject({ status: 422, body: { codigo: 'FECHA_FUTURA' } });
    expect((await editar(1, { activo: false })).status).toBe(200);
    await expect(registrarIngreso(1, { fecha: '2026-11-25', valor: 60000 })).resolves.toMatchObject({ status: 409, body: { codigo: 'VEHICULO_INACTIVO' } });
  });

  describe('un ingreso guardado (S10)', () => {
    // XYZ789 (cuota de $60.000) recibe dos ingresos; KLM456 es de la segunda cuenta.
    beforeEach(async () => {
      expect((await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 })).status).toBe(201);
      expect((await registrarIngreso(1, { fecha: '2026-11-25', valor: 40000, motivo: 'Reparación', nota: 'Pagó tarde' })).status).toBe(201);
    });

    it('lee un ingreso con la placa y el estado de su vehículo', async () => {
      const visto = await verIngreso(2);
      expect(visto.status).toBe(200);
      expect(visto.body).toEqual({
        id: 2, vehiculo_id: 1, tipo: 'TAXI', fecha: '2026-11-25', valor: 40000, cuota_referencia: 60000,
        motivo: 'Reparación', nota: 'Pagó tarde', ahorro_prima: null, vehiculo: { id: 1, placa: 'XYZ789', tipo: 'TAXI', activo: true },
      });
    });

    it('edita la fecha, el valor, el motivo y la nota, y conserva el tipo y la cuota de referencia', async () => {
      expect((await editar(1, { cuota_diaria: 70000 })).status).toBe(200);
      const editado = await editarIngreso(2, { fecha: '2026-11-23', valor: 60000, motivo: '', nota: null });
      expect(editado.status).toBe(200);
      // Vuelve a la cuota de ese día ($60.000), así que el motivo ya no hace falta; la cuota nueva no cuenta.
      expect(editado.body).toEqual({ id: 2, vehiculo_id: 1, tipo: 'TAXI', fecha: '2026-11-23', valor: 60000, cuota_referencia: 60000, motivo: null, nota: null, ahorro_prima: null });
      expect((await ingresos(1)).body.map((x: { fecha: string }) => x.fecha)).toEqual(['2026-11-24', '2026-11-23']);
    });

    it('aplica las reglas del registro: motivo, fecha futura y una fecha por vehículo', async () => {
      await expect(editarIngreso(1, { valor: 0 })).resolves.toMatchObject({ status: 422, body: { codigo: 'MOTIVO_REQUERIDO', campos: { motivo: expect.any(String) } } });
      await expect(editarIngreso(2, { motivo: '   ' })).resolves.toMatchObject({ status: 422, body: { codigo: 'MOTIVO_REQUERIDO' } });
      await expect(editarIngreso(1, { fecha: '2099-01-01' })).resolves.toMatchObject({ status: 422, body: { codigo: 'FECHA_FUTURA', campos: { fecha: expect.any(String) } } });
      const duplicado = await editarIngreso(1, { fecha: '2026-11-25' });
      expect(duplicado.status).toBe(409);
      expect(duplicado.body).toEqual({ codigo: 'INGRESO_DUPLICADO', mensaje: 'Ya existe un ingreso para ese vehículo y esa fecha.' });
      expect((await verIngreso(1)).body).toMatchObject({ fecha: '2026-11-24', valor: 60000 });
    });

    it('valida cada campo y no acepta el tipo, la cuota ni el vehículo', async () => {
      const respuesta = await editarIngreso(1, { fecha: null, valor: -1, tipo: 'INDRIVE', cuota_referencia: 0, vehiculo_id: 3 });
      expect(respuesta.status).toBe(400);
      expect(respuesta.body.campos).toEqual({
        fecha: 'Escribe una fecha válida.',
        valor: 'El valor no puede ser negativo.',
        tipo: 'Este campo no está permitido.',
        cuota_referencia: 'Este campo no está permitido.',
        vehiculo_id: 'Este campo no está permitido.',
      });
      expect(hasura.consultas).not.toContain('ActualizarIngreso');
    });

    it('rechaza un valor más grande que el de la base y una fecha que no existe o con hora', async () => {
      const casos: Array<[object, Record<string, string>]> = [
        [{ fecha: '2026-11-26', valor: 3_000_000_000 }, { valor: 'El valor es demasiado alto.' }],
        [{ fecha: '2026-02-31', valor: 60000 }, { fecha: 'Escribe una fecha válida.' }],
        [{ fecha: '2026-11-26T23:00:00Z', valor: 60000 }, { fecha: 'Escribe una fecha válida.' }],
      ];
      const antes = hasura.consultas.length;
      for (const [body, campos] of casos) {
        for (const respuesta of [await registrarIngreso(1, body), await editarIngreso(1, body)]) {
          expect(respuesta.status).toBe(400);
          expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'Revisa los datos marcados.', campos });
        }
      }
      expect(hasura.consultas.slice(antes)).not.toContain('CrearIngreso');
      expect(hasura.consultas.slice(antes)).not.toContain('ActualizarIngreso');
    });

    it('un vehículo desactivado no recibe ingresos nuevos, pero los suyos se editan y se eliminan', async () => {
      expect((await editar(1, { activo: false })).status).toBe(200);
      await expect(registrarIngreso(1, { fecha: '2026-11-26', valor: 60000 })).resolves.toMatchObject({ status: 409, body: { codigo: 'VEHICULO_INACTIVO' } });
      expect((await verIngreso(1)).body.vehiculo.activo).toBe(false);
      await expect(editarIngreso(1, { nota: 'Corregido' })).resolves.toMatchObject({ status: 200, body: { nota: 'Corregido' } });
      expect((await eliminarIngreso(1)).status).toBe(204);
    });

    it('eliminar es definitivo, baja el conteo del vehículo y después responde 404', async () => {
      expect((await ver(1)).body.registros.ingresos).toBe(3);
      const eliminado = await eliminarIngreso(2);
      expect(eliminado.status).toBe(204);
      expect(eliminado.text).toBe('');
      expect((await ver(1)).body.registros.ingresos).toBe(2);
      expect((await ingresos(1)).body.map((x: { id: number }) => x.id)).toEqual([1]);
      for (const respuesta of [await verIngreso(2), await editarIngreso(2, { nota: 'X' }), await eliminarIngreso(2)]) {
        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toEqual({ codigo: 'INGRESO_NO_ENCONTRADO', mensaje: 'No encontramos ese ingreso en tu cuenta.' });
      }
    });

    it('la otra cuenta recibe 404 al leer, editar o eliminar, y el ingreso no cambia', async () => {
      for (const respuesta of [await verIngreso(2, 2), await editarIngreso(2, { valor: 1 }, 2), await eliminarIngreso(2, 2)]) {
        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toEqual({ codigo: 'INGRESO_NO_ENCONTRADO', mensaje: 'No encontramos ese ingreso en tu cuenta.' });
      }
      expect((await verIngreso(2)).body).toMatchObject({ valor: 40000, motivo: 'Reparación' });
    });

    it('un id mal escrito responde 400 sin consultar Hasura', async () => {
      const antes = hasura.consultas.length;
      for (const id of ['abc', '0', '1.5', '99999999999']) {
        for (const respuesta of [await verIngreso(id), await editarIngreso(id, { nota: 'X' }), await eliminarIngreso(id)]) {
          expect(respuesta.status).toBe(400);
          expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'El número del ingreso no es válido.' });
        }
      }
      expect(hasura.consultas).toHaveLength(antes);
    });
  });

  // La regla de Katerin: siempre deja $5.000, aunque no se complete la cuota.
  describe('el ahorro automático para la prima (sesión 32)', () => {
    const CATEGORIA_AHORRO = 5;
    const ahorros = async () => ((await gastos(1)).body as Array<{ fecha: string; valor: number; categoria_id: number; ingreso_id: number | null }>)
      .map(({ fecha, valor, categoria_id, ingreso_id }) => ({ fecha, valor, categoria_id, ingreso_id }));
    const ahorro = (fecha: string, ingreso_id: number | null = 1) => ({ fecha, valor: 5000, categoria_id: CATEGORIA_AHORRO, ingreso_id });
    const aMano = (fecha: string) => registrarGasto(1, { fecha, valor: 5000, descripcion: 'Ahorro', categoria_id: CATEGORIA_AHORRO });
    const marcada = () => hasura.categorias.find((x) => x.id === CATEGORIA_AHORRO)!;

    beforeEach(() => {
      marcada().es_ahorro_prima = true;
    });

    it('con $50.000 quedan $5.000 de ahorro y $45.000 de neto; el ingreso conserva su valor', async () => {
      const creado = await registrarIngreso(1, { fecha: '2026-11-24', valor: 50000, motivo: 'No completó' });
      expect(creado.status).toBe(201);
      expect(creado.body).toMatchObject({ valor: 50000, ahorro_prima: 5000, ahorro_omitido: null });
      expect(await ahorros()).toEqual([ahorro('2026-11-24')]);
      expect(await totales(1, '2026-11')).toMatchObject({ ingresos: 50000, gastos: 5000, neto: 45000 });
      expect((await verIngreso(1)).body.ahorro_prima).toBe(5000);
      expect((await ingresos(1)).body[0].ahorro_prima).toBe(5000);
    });

    it.each([[0, null], [4999, null], [5000, 5000]])('con un ingreso de %i, el ahorro es %s', async (valor, esperado) => {
      const creado = await registrarIngreso(1, { fecha: '2026-11-24', valor, motivo: 'Taller' });
      expect(creado.body).toMatchObject({ ahorro_prima: esperado, ahorro_omitido: null });
      expect(await ahorros()).toHaveLength(esperado ? 1 : 0);
    });

    it('reconoce la categoría aunque se renombre; desactivada, no crea ahorros', async () => {
      expect((await editarCategoria(CATEGORIA_AHORRO, { nombre: 'Prima' })).status).toBe(200);
      expect((await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 })).body.ahorro_prima).toBe(5000);
      expect((await editarCategoria(CATEGORIA_AHORRO, { activo: false })).status).toBe(204);
      expect((await registrarIngreso(1, { fecha: '2026-11-25', valor: 60000 })).body).toMatchObject({ ahorro_prima: null, ahorro_omitido: 'CATEGORIA_DESACTIVADA' });
    });

    it('un ingreso de inDrive no crea ahorro', async () => {
      hasura.categorias.find((x) => x.id === 6)!.es_ahorro_prima = true;
      const creado = await registrarIngreso(3, { fecha: '2026-11-24', valor: 85000 }, 2);
      expect(creado.status).toBe(201);
      expect(creado.body.ahorro_prima).toBeNull();
      expect(hasura.gastos).toEqual([]);
    });

    it('si ese día ya se registró a mano, no crea otro; al mover un ingreso a ese día, queda solo el registrado', async () => {
      expect((await aMano('2026-11-24')).status).toBe(201);
      expect((await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 })).body).toMatchObject({ ahorro_prima: null, ahorro_omitido: 'YA_REGISTRADO' });
      expect(await ahorros()).toEqual([ahorro('2026-11-24', null)]);

      expect((await aMano('2026-11-20')).status).toBe(201);
      expect((await registrarIngreso(1, { fecha: '2026-11-21', valor: 60000 })).body.ahorro_prima).toBe(5000);
      expect((await editarIngreso(2, { fecha: '2026-11-20' })).body.ahorro_prima).toBeNull();
      expect(await ahorros()).toEqual([ahorro('2026-11-24', null), ahorro('2026-11-20', null)]);
    });

    it('si se mueve por error a un día con el ahorro registrado a mano, al corregir la fecha lo recupera', async () => {
      expect((await aMano('2026-11-20')).status).toBe(201);
      expect((await registrarIngreso(1, { fecha: '2026-11-21', valor: 60000 })).body.ahorro_prima).toBe(5000);
      expect((await editarIngreso(1, { fecha: '2026-11-20' })).body.ahorro_prima).toBeNull();
      expect((await editarIngreso(1, { fecha: '2026-11-21' })).body.ahorro_prima).toBe(5000);
      const guardados = await ahorros();
      expect(guardados).toHaveLength(2);
      expect(guardados).toEqual(expect.arrayContaining([ahorro('2026-11-20', null), ahorro('2026-11-21')]));
    });

    it('sigue la fecha del ingreso, se quita si el valor deja de alcanzar y vuelve si alcanza otra vez', async () => {
      await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 });
      expect((await editarIngreso(1, { fecha: '2026-11-23' })).body.ahorro_prima).toBe(5000);
      expect(await ahorros()).toEqual([ahorro('2026-11-23')]);
      expect((await editarIngreso(1, { valor: 0, motivo: 'Taller' })).body.ahorro_prima).toBeNull();
      expect(await ahorros()).toEqual([]);
      expect((await editarIngreso(1, { valor: 60000, motivo: '' })).body.ahorro_prima).toBe(5000);
      expect(await ahorros()).toEqual([ahorro('2026-11-23')]);
      expect((await ver(1)).body.registros).toMatchObject({ ingresos: 2, gastos: 2 });
    });

    it('eliminar el ingreso elimina su ahorro y ningún otro gasto', async () => {
      await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 });
      await aMano('2026-11-20');
      expect((await eliminarIngreso(1)).status).toBe(204);
      expect(await ahorros()).toEqual([ahorro('2026-11-20', null)]);
    });

    it('un ingreso anterior no recibe ahorro al corregirlo, ni uno de un vehículo desactivado', async () => {
      marcada().es_ahorro_prima = false;
      await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 });
      await registrarIngreso(1, { fecha: '2026-11-25', valor: 0, motivo: 'Taller' });
      marcada().es_ahorro_prima = true;
      for (const x of hasura.ingresos) x.creado_en = '2026-12-20T12:00:00+00:00';
      expect((await editarIngreso(1, { fecha: '2026-11-23', nota: 'Corregida' })).body.ahorro_prima).toBeNull();
      expect((await editar(1, { activo: false })).status).toBe(200);
      const editado = await editarIngreso(2, { valor: 60000 });
      expect(editado.status).toBe(200);
      expect(editado.body.ahorro_prima).toBeNull();
      expect(await ahorros()).toEqual([]);
    });

    describe('el total del semestre', () => {
      beforeEach(() => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date('2027-01-01T04:59:00Z')); // En Bogotá todavía es 31 de diciembre.
      });

      afterEach(() => {
        vi.useRealTimers();
      });

      const total = async (id = 1, cuenta: 1 | 2 = 1) => (await ver(id, cuenta)).body.ahorro_prima;

      it('suma los automáticos y los registrados a mano, cuenta los días y no los gastos, y empieza en cero el 1 de enero', async () => {
        await aMano('2026-06-30');
        await registrarIngreso(1, { fecha: '2026-07-01', valor: 60000 });
        await registrarIngreso(1, { fecha: '2026-12-31', valor: 60000 });
        await aMano('2026-12-31');
        await registrarGasto(1, { fecha: '2026-12-31', valor: 20000, descripcion: 'Tanqueada', categoria_id: 1 });
        expect(await total()).toEqual({ semestre: '2026-2', valor: 15000, dias: 2, anterior: { semestre: '2026-1', valor: 5000, dias: 1 } });

        vi.setSystemTime(new Date('2027-01-01T05:00:00Z'));
        expect(await total()).toEqual({ semestre: '2027-1', valor: 0, dias: 0, anterior: { semestre: '2026-2', valor: 15000, dias: 2 } });
      });

      it('se conserva si la categoría se desactiva, y un particular no lo tiene', async () => {
        await registrarIngreso(1, { fecha: '2026-12-30', valor: 60000 });
        await editarCategoria(CATEGORIA_AHORRO, { activo: false });
        expect(await total()).toMatchObject({ valor: 5000, dias: 1 });
        expect(await total(3, 2)).toBeNull();
      });
    });

    it('el ahorro automático no se edita ni se elimina desde los gastos', async () => {
      await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 });
      expect((await verGasto(1)).body.ingreso_id).toBe(1);
      for (const respuesta of [await editarGasto(1, { valor: 1 }), await eliminarGasto(1)]) {
        expect(respuesta.status).toBe(409);
        expect(respuesta.body).toEqual({ codigo: 'GASTO_DE_UN_INGRESO', mensaje: 'Este ahorro se creó con un ingreso. Para cambiarlo, edita o elimina ese ingreso.' });
      }
      expect(await ahorros()).toEqual([ahorro('2026-11-24')]);
    });

    it('si el ahorro no se puede guardar, el ingreso tampoco queda', async () => {
      // La categoría desaparece entre la lectura y la inserción.
      const responder = hasura.request.bind(hasura);
      vi.spyOn(hasura, 'request').mockImplementation((query, variables) => {
        if (query.includes('mutation CrearIngreso')) hasura.categorias = [];
        return responder(query, variables) as Promise<never>;
      });
      expect((await registrarIngreso(1, { fecha: '2026-11-24', valor: 60000 })).status).toBe(503);
      expect(hasura.ingresos).toEqual([]);
    });
  });

  it('un campo reservado en el body responde 400 y el vehículo no cambia', async () => {
    const nuevo = await crear({ ...TAXI_NUEVO, usuario_id: 2, id: 99, creado_en: '2020-01-01' });
    expect(nuevo.status).toBe(400);
    expect(nuevo.body).toEqual({
      codigo: 'DATOS_INVALIDOS',
      mensaje: 'Revisa los datos marcados.',
      campos: {
        usuario_id: 'Este campo no está permitido.',
        id: 'Este campo no está permitido.',
        creado_en: 'Este campo no está permitido.',
      },
    });
    expect(await placas(2)).toEqual(['KLM456']);
    expect(await placas(1)).toEqual(['ABC123', 'XYZ789']);

    const antes = (await ver(2)).body;
    const cambio = await editar(2, { marca: 'Otra marca', usuario_id: 2 });
    expect(cambio.status).toBe(400);
    expect(cambio.body.campos).toEqual({ usuario_id: 'Este campo no está permitido.' });
    expect((await ver(2)).body).toEqual(antes);
  });

  it('ningún body acepta una consulta GraphQL ni un id mal escrito', async () => {
    const consulta = await crear({ ...TAXI_NUEVO, query: 'mutation { delete_vehiculos(where: {}) { affected_rows } }' });
    expect(consulta.status).toBe(400);
    expect(consulta.body.campos).toEqual({ query: 'Este campo no está permitido.' });
    expect(hasura.consultas).not.toContain('CrearVehiculo');

    for (const id of ['abc', '0', '1.5', '99999999999']) {
      const respuesta = await ver(id);
      expect(respuesta.status).toBe(400);
      expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'El número del vehículo no es válido.' });
    }
  });

  it('con sesión, un cuerpo con demasiados niveles o el carácter nulo no llega a Hasura', async () => {
    for (const cuerpo of [{ ...TAXI_NUEVO, marca: 'a\u0000b' }, JSON.parse('['.repeat(5000) + ']'.repeat(5000))]) {
      const respuesta = await crear(cuerpo);
      expect(respuesta.status).toBe(400);
      expect(respuesta.body).toEqual({
        codigo: 'DATOS_INVALIDOS',
        mensaje: 'Los datos enviados no tienen el formato esperado.',
      });
    }
    expect(hasura.consultas).not.toContain('CrearVehiculo');
  });

  it('valida cada campo con un mensaje claro', async () => {
    const respuesta = await crear({ placa: 'ABC-123', marca: '   ', tipo: 'MOTO', cuota_diaria: -1, habilitado_indrive: 'sí' });
    expect(respuesta.status).toBe(400);
    expect(respuesta.body.campos).toEqual({
      placa: 'La placa lleva solo letras y números, hasta 10.',
      marca: 'Escribe la marca.',
      modelo: 'Escribe el modelo.',
      tipo: 'Elige si es taxi o particular.',
      cuota_diaria: 'La cuota no puede ser negativa.',
      habilitado_indrive: 'Indica si está habilitado para inDrive.',
    });
  });

  it('la otra cuenta recibe 404 al ver, editar o eliminar, y el vehículo no cambia', async () => {
    const noEncontrado = { codigo: 'VEHICULO_NO_ENCONTRADO', mensaje: 'No encontramos ese vehículo en tu cuenta.' };
    for (const respuesta of [await ver(2, 2), await editar(2, { marca: 'Ajena' }, 2), await eliminar(2, 2)]) {
      expect(respuesta.status).toBe(404);
      expect(respuesta.body).toEqual(noEncontrado);
    }
    expect((await ver(2)).body).toMatchObject({ placa: 'ABC123', marca: 'Vehículo de ejemplo' });
  });

  it('una placa repetida responde 409 en la misma cuenta y 201 en la otra', async () => {
    const repetida = await crear({ ...TAXI_NUEVO, placa: 'xyz 789' });
    expect(repetida.status).toBe(409);
    expect(repetida.body).toEqual({
      codigo: 'PLACA_REPETIDA',
      mensaje: 'Ya tienes un vehículo con esa placa.',
      campos: { placa: 'Ya tienes un vehículo con esa placa.' },
    });
    expect((await editar(2, { placa: 'XYZ789' })).status).toBe(409);

    const enOtraCuenta = await crear({ ...TAXI_NUEVO, placa: 'XYZ789' }, 2);
    expect(enOtraCuenta.status).toBe(201);
    expect(await placas(2)).toEqual(['KLM456', 'XYZ789']);
  });

  it('un tipo incoherente responde 422 TIPO_INCOHERENTE', async () => {
    const casos: [object, string, string][] = [
      [{ ...TAXI_NUEVO, cuota_diaria: undefined }, 'cuota_diaria', 'Un taxi necesita su cuota diaria.'],
      [{ ...TAXI_NUEVO, habilitado_indrive: true }, 'habilitado_indrive', 'Un taxi no se habilita para inDrive.'],
      [{ placa: 'PAR001', marca: 'Marca', modelo: 'Modelo', tipo: 'PARTICULAR', cuota_diaria: 10 }, 'cuota_diaria', 'Un particular no lleva cuota diaria.'],
      [{ placa: 'PAR001', marca: 'Marca', modelo: 'Modelo', tipo: 'PARTICULAR', conductor: 'Alguien' }, 'conductor', 'Un particular no lleva conductor.'],
    ];
    for (const [body, campo, mensaje] of casos) {
      const respuesta = await crear(body);
      expect(respuesta.status).toBe(422);
      expect(respuesta.body).toEqual({ codigo: 'TIPO_INCOHERENTE', mensaje, campos: { [campo]: mensaje } });
    }
    // Al editar se revisa el resultado completo: el particular pasa a taxi sin cuota.
    expect((await editar(2, { tipo: 'TAXI' })).status).toBe(422);
    expect(await placas()).toEqual(['ABC123', 'XYZ789']);
  });

  it('un vehículo con ingresos no cambia de tipo; sin ingresos, sí', async () => {
    const conIngresos = await editar(1, { tipo: 'PARTICULAR', cuota_diaria: null, conductor: null });
    expect(conIngresos.status).toBe(409);
    expect(conIngresos.body.codigo).toBe('VEHICULO_CON_INGRESOS');
    expect((await ver(1)).body).toMatchObject({ tipo: 'TAXI', cuota_diaria: 60000 });

    const sinIngresos = await editar(2, { tipo: 'TAXI', cuota_diaria: 50000 });
    expect(sinIngresos.status).toBe(200);
    expect(sinIngresos.body).toMatchObject({ tipo: 'TAXI', cuota_diaria: 50000, habilitado_indrive: false });
  });

  it('eliminar con registros responde 409, y desactivarlo responde 200', async () => {
    const conRegistros = await eliminar(1);
    expect(conRegistros.status).toBe(409);
    expect(conRegistros.body).toEqual({
      codigo: 'VEHICULO_CON_REGISTROS',
      mensaje: 'Este vehículo tiene ingresos, gastos o documentos. Desactívalo para conservarlos.',
    });

    const desactivado = await editar(1, { activo: false });
    expect(desactivado.status).toBe(200);
    expect(desactivado.body).toMatchObject({ placa: 'XYZ789', activo: false });

    // Un vehículo inactivo se consulta y se edita; en la flota va al final y no cuenta.
    expect((await ver(1)).body).toMatchObject({ activo: false, registros: { ingresos: 1, gastos: 1, documentos: 1 } });
    expect((await editar(1, { conductor: 'Otro conductor' })).body).toMatchObject({ conductor: 'Otro conductor', activo: false });
    const flota = (await listar()).body;
    expect(flota.vehiculos.map((v: { placa: string }) => v.placa)).toEqual(['ABC123', 'XYZ789']);
    expect(flota.conteos).toEqual({ vehiculos: 1, taxis: 0, particulares: 1 });
  });

  it('un vehículo desactivado se vuelve a activar: cuenta otra vez en la flota y recibe registros', async () => {
    await editar(1, { activo: false });
    const activado = await editar(1, { activo: true });
    expect(activado.status).toBe(200);
    expect(activado.body).toMatchObject({ placa: 'XYZ789', activo: true });
    expect((await listar()).body.conteos).toEqual({ vehiculos: 2, taxis: 1, particulares: 1 });
    expect((await registrarIngreso(1, { fecha: '2026-11-26', valor: 60000 })).status).toBe(201);
  });

  describe('categorías de gasto (S09)', () => {
    it('lista las de la cuenta por nombre, activas e inactivas; la otra cuenta ve solo las suyas', async () => {
      hasura.categorias.find((x) => x.id === 5)!.es_ahorro_prima = true;
      expect((await editarCategoria(2, { activo: false })).status).toBe(204);
      const lista = await verCategorias();
      expect(lista.status).toBe(200);
      expect(lista.body).toEqual([
        { id: 5, nombre: 'Ahorro prima conductor', activo: true, es_ahorro_prima: true },
        { id: 1, nombre: 'Combustible', activo: true, es_ahorro_prima: false },
        { id: 2, nombre: 'Lavado', activo: false, es_ahorro_prima: false },
        { id: 3, nombre: 'Mantenimiento', activo: true, es_ahorro_prima: false },
        { id: 4, nombre: 'Repuestos', activo: true, es_ahorro_prima: false },
      ]);
      expect((await verCategorias(2)).body).toEqual([{ id: 6, nombre: 'Combustible', activo: true, es_ahorro_prima: false }]);
    });

    it('crea una categoría activa y sin espacios sobrantes; un nombre repetido con otras mayúsculas responde 409', async () => {
      const creada = await crearCategoria({ nombre: '  Seguros  ' });
      expect(creada.status).toBe(201);
      expect(creada.body).toEqual({ id: 7, nombre: 'Seguros', activo: true, es_ahorro_prima: false });

      const repetida = await crearCategoria({ nombre: 'COMBUSTIBLE' });
      expect(repetida.status).toBe(409);
      expect(repetida.body).toEqual({
        codigo: 'CATEGORIA_REPETIDA',
        mensaje: 'Ya tienes una categoría con ese nombre.',
        campos: { nombre: 'Ya tienes una categoría con ese nombre.' },
      });
      // En la otra cuenta el nombre está libre.
      expect((await crearCategoria({ nombre: 'Seguros' }, 2)).status).toBe(201);
      expect((await verCategorias()).body).toHaveLength(6);
    });

    it('valida el nombre y no acepta la cuenta ni el estado al crear', async () => {
      for (const [body, campos] of [
        [{ nombre: '   ' }, { nombre: 'Escribe el nombre de la categoría.' }],
        [{ nombre: null }, { nombre: 'Escribe el nombre de la categoría.' }],
        [{ nombre: 'x'.repeat(41) }, { nombre: 'El nombre tiene hasta 40 caracteres.' }],
        // 42 caracteres para la base, que lo rechazaría con un 503 si pasara de aquí.
        [{ nombre: '❤️'.repeat(21) }, { nombre: 'El nombre tiene hasta 40 caracteres.' }],
        [{ nombre: 'Peajes', usuario_id: 2, activo: false }, { usuario_id: 'Este campo no está permitido.', activo: 'Este campo no está permitido.' }],
      ] as const) {
        const respuesta = await crearCategoria(body);
        expect(respuesta.status).toBe(400);
        expect(respuesta.body.campos).toEqual(campos);
      }
      expect(hasura.consultas).not.toContain('CrearCategoria');
    });

    it('renombrar responde 200 y los gastos anteriores muestran el nombre nuevo', async () => {
      expect((await registrarGasto(1, { fecha: '2026-11-20', valor: 20000, descripcion: 'Lavado completo', categoria_id: 2 })).status).toBe(201);
      const renombrada = await editarCategoria(2, { nombre: ' Lavado y aspirado ' });
      expect(renombrada.status).toBe(200);
      expect(renombrada.body).toEqual({ id: 2, nombre: 'Lavado y aspirado', activo: true, es_ahorro_prima: false });
      expect((await gastos(1)).body[0].categoria).toEqual({ id: 2, nombre: 'Lavado y aspirado', activo: true });

      const repetida = await editarCategoria(2, { nombre: 'repuestos' });
      expect(repetida.status).toBe(409);
      expect(repetida.body.codigo).toBe('CATEGORIA_REPETIDA');
      // Cambiar solo las mayúsculas de su propio nombre sí se puede.
      expect((await editarCategoria(4, { nombre: 'REPUESTOS' })).body).toEqual({ id: 4, nombre: 'REPUESTOS', activo: true, es_ahorro_prima: false });
    });

    it('desactivar responde 204 sin cuerpo y activar responde 200; no se reciben las dos cosas a la vez', async () => {
      const desactivada = await editarCategoria(3, { activo: false });
      expect(desactivada.status).toBe(204);
      expect(desactivada.text).toBe('');
      expect((await verCategorias()).body).toContainEqual({ id: 3, nombre: 'Mantenimiento', activo: false, es_ahorro_prima: false });

      const activada = await editarCategoria(3, { activo: true });
      expect(activada.status).toBe(200);
      expect(activada.body).toEqual({ id: 3, nombre: 'Mantenimiento', activo: true, es_ahorro_prima: false });

      for (const body of [{}, { nombre: 'Otra', activo: false }]) {
        const respuesta = await editarCategoria(3, body);
        expect(respuesta.status).toBe(400);
        expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'Envía el nombre nuevo o el estado de la categoría, uno a la vez.' });
      }
      const conTexto = await editarCategoria(3, { activo: 'no' });
      expect(conTexto.status).toBe(400);
      expect(conTexto.body.campos).toEqual({ activo: 'Indica si la categoría queda activa.' });
    });

    it('la otra cuenta recibe 404 y la categoría no cambia; un id mal escrito responde 400 sin consultar Hasura', async () => {
      for (const body of [{ nombre: 'Ajena' }, { activo: false }]) {
        const respuesta = await editarCategoria(1, body, 2);
        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toEqual({ codigo: 'CATEGORIA_NO_ENCONTRADA', mensaje: 'No encontramos esa categoría en tu cuenta.' });
      }
      expect((await verCategorias()).body).toContainEqual({ id: 1, nombre: 'Combustible', activo: true, es_ahorro_prima: false });

      const antes = hasura.consultas.length;
      for (const id of ['abc', '0', '1.5', '99999999999']) {
        const respuesta = await editarCategoria(id, { nombre: 'X' });
        expect(respuesta.status).toBe(400);
        expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'El número de la categoría no es válido.' });
      }
      expect(hasura.consultas).toHaveLength(antes);
    });
  });

  describe('gastos (S04 y S11)', () => {
    const COMBUSTIBLE = { id: 1, nombre: 'Combustible', activo: true };

    it('registra gastos, varios el mismo día, y los lista del más reciente al más antiguo con su categoría', async () => {
      const creado = await registrarGasto(1, { fecha: '2026-11-20', valor: 85000, descripcion: '  Tanqueada  ', categoria_id: 1 });
      expect(creado.status).toBe(201);
      expect(creado.body).toEqual({ id: 1, vehiculo_id: 1, categoria_id: 1, fecha: '2026-11-20', valor: 85000, descripcion: 'Tanqueada', ingreso_id: null, categoria: COMBUSTIBLE });
      expect((await registrarGasto(1, { fecha: '2026-11-20', valor: 5000, descripcion: 'Ahorro del día', categoria_id: 5 })).status).toBe(201);
      expect((await registrarGasto(1, { fecha: '2026-11-18', valor: 20000, descripcion: 'Lavado', categoria_id: 2 })).status).toBe(201);

      const lista = await gastos(1);
      expect(lista.status).toBe(200);
      expect(lista.body.map((x: { id: number }) => x.id)).toEqual([2, 1, 3]);
      expect((await ver(1)).body.registros.gastos).toBe(4);
      expect((await gastos(2)).body).toEqual([]);
    });

    it('aplica las reglas: fecha futura, categoría no válida, vehículo de otra cuenta y vehículo desactivado', async () => {
      const gasto = { fecha: '2026-11-20', valor: 10000, descripcion: 'Aceite' };
      const futura = await registrarGasto(1, { ...gasto, fecha: '2099-01-01', categoria_id: 1 });
      expect(futura.status).toBe(422);
      expect(futura.body).toEqual({ codigo: 'FECHA_FUTURA', mensaje: 'La fecha no puede ser posterior a hoy.', campos: { fecha: 'La fecha no puede ser posterior a hoy.' } });

      expect((await editarCategoria(3, { activo: false })).status).toBe(204);
      // Desactivada, de la otra cuenta o inexistente.
      for (const categoria_id of [3, 6, 999]) {
        const respuesta = await registrarGasto(1, { ...gasto, categoria_id });
        expect(respuesta.status).toBe(422);
        expect(respuesta.body).toEqual({
          codigo: 'CATEGORIA_NO_VALIDA',
          mensaje: 'Elige una categoría activa de tu cuenta.',
          campos: { categoria_id: 'Elige una categoría activa de tu cuenta.' },
        });
      }

      for (const respuesta of [await registrarGasto(3, { ...gasto, categoria_id: 1 }), await gastos(3), await gastos(999)]) {
        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toEqual({ codigo: 'VEHICULO_NO_ENCONTRADO', mensaje: 'No encontramos ese vehículo en tu cuenta.' });
      }

      expect((await editar(1, { activo: false })).status).toBe(200);
      const inactivo = await registrarGasto(1, { ...gasto, categoria_id: 1 });
      expect(inactivo.status).toBe(409);
      expect(inactivo.body).toEqual({ codigo: 'VEHICULO_INACTIVO', mensaje: 'Este vehículo está desactivado y no recibe nuevos gastos.' });
      expect(hasura.consultas).not.toContain('CrearGasto');
      expect(hasura.gastos).toEqual([]);
    });

    it('valida cada campo y no acepta el vehículo ni la cuenta en el body', async () => {
      const respuesta = await registrarGasto(1, { fecha: '25/11/2026', valor: 1500.5, descripcion: '   ', vehiculo_id: 3, usuario_id: 2 });
      expect(respuesta.status).toBe(400);
      expect(respuesta.body.campos).toEqual({
        fecha: 'Escribe una fecha válida.',
        valor: 'Escribe el valor en pesos, sin decimales.',
        descripcion: 'Escribe la descripción del gasto.',
        categoria_id: 'Elige una categoría.',
        vehiculo_id: 'Este campo no está permitido.',
        usuario_id: 'Este campo no está permitido.',
      });
      const otros = await registrarGasto(1, { fecha: '2026-11-20', valor: 0, descripcion: 'x'.repeat(121), categoria_id: '1' });
      expect(otros.body.campos).toEqual({
        valor: 'El valor debe ser mayor que cero.',
        descripcion: 'La descripción tiene hasta 120 caracteres.',
        categoria_id: 'Elige una categoría.',
      });
      for (const fecha of ['2026-02-31', '2026-11-20T23:00:00Z']) {
        const respuesta = await registrarGasto(1, { fecha, valor: 1000, descripcion: 'Lavado', categoria_id: 2 });
        expect(respuesta.status).toBe(400);
        expect(respuesta.body.campos).toEqual({ fecha: 'Escribe una fecha válida.' });
        const editado = await editarGasto(2, { fecha });
        expect(editado.status).toBe(400);
        expect(editado.body.campos).toEqual({ fecha: 'Escribe una fecha válida.' });
      }
      expect(hasura.consultas).not.toContain('VehiculoParaGasto');
    });

    describe('un gasto guardado', () => {
      // XYZ789 tiene un gasto de Mantenimiento (id 1) y otro de Combustible (id 2).
      beforeEach(async () => {
        expect((await registrarGasto(1, { fecha: '2026-11-19', valor: 120000, descripcion: 'Cambio de frenos', categoria_id: 3 })).status).toBe(201);
        expect((await registrarGasto(1, { fecha: '2026-11-21', valor: 85000, descripcion: 'Tanqueada', categoria_id: 1 })).status).toBe(201);
      });

      it('lee un gasto con su categoría y la placa y el estado de su vehículo', async () => {
        const visto = await verGasto(1);
        expect(visto.status).toBe(200);
        expect(visto.body).toEqual({
          id: 1, vehiculo_id: 1, categoria_id: 3, fecha: '2026-11-19', valor: 120000, descripcion: 'Cambio de frenos', ingreso_id: null,
          categoria: { id: 3, nombre: 'Mantenimiento', activo: true }, vehiculo: { id: 1, placa: 'XYZ789', tipo: 'TAXI', activo: true },
        });
      });

      it('edita la fecha, el valor, la descripción y la categoría', async () => {
        const editado = await editarGasto(2, { fecha: '2026-11-22', valor: 90000, descripcion: ' Tanqueada completa ', categoria_id: 4 });
        expect(editado.status).toBe(200);
        expect(editado.body).toEqual({
          id: 2, vehiculo_id: 1, categoria_id: 4, fecha: '2026-11-22', valor: 90000, descripcion: 'Tanqueada completa', ingreso_id: null,
          categoria: { id: 4, nombre: 'Repuestos', activo: true },
        });
        await expect(editarGasto(2, { fecha: '2099-01-01' })).resolves.toMatchObject({ status: 422, body: { codigo: 'FECHA_FUTURA' } });
        await expect(editarGasto(2, { valor: null, categoria_id: null })).resolves.toMatchObject({ status: 400, body: { campos: { valor: expect.any(String), categoria_id: 'Elige una categoría.' } } });
        await expect(editarGasto(2, { vehiculo_id: 2 })).resolves.toMatchObject({ status: 400, body: { campos: { vehiculo_id: 'Este campo no está permitido.' } } });
        expect((await verGasto(2)).body).toMatchObject({ fecha: '2026-11-22', valor: 90000 });
      });

      it('conserva su categoría desactivada, pero no cambia a una desactivada ni a una de otra cuenta', async () => {
        expect((await editarCategoria(3, { activo: false })).status).toBe(204);
        const conserva = await editarGasto(1, { valor: 125000, categoria_id: 3 });
        expect(conserva.status).toBe(200);
        expect(conserva.body).toMatchObject({ valor: 125000, categoria: { id: 3, nombre: 'Mantenimiento', activo: false } });
        await expect(editarGasto(1, { descripcion: 'Frenos y pastillas' })).resolves.toMatchObject({ status: 200, body: { categoria_id: 3 } });

        for (const categoria_id of [3, 6]) {
          const otro = categoria_id === 3 ? 2 : 1;
          const respuesta = await editarGasto(otro, { categoria_id });
          expect(respuesta.status).toBe(422);
          expect(respuesta.body.codigo).toBe('CATEGORIA_NO_VALIDA');
        }
        expect((await verGasto(2)).body.categoria_id).toBe(1);
        // Vuelta a activar, se puede elegir otra vez.
        expect((await editarCategoria(3, { activo: true })).status).toBe(200);
        await expect(editarGasto(2, { categoria_id: 3 })).resolves.toMatchObject({ status: 200, body: { categoria_id: 3 } });
      });

      it('los gastos de un vehículo desactivado se ven, se editan y se eliminan', async () => {
        expect((await editar(1, { activo: false })).status).toBe(200);
        expect((await verGasto(1)).body.vehiculo.activo).toBe(false);
        expect((await gastos(1)).body).toHaveLength(2);
        await expect(editarGasto(1, { descripcion: 'Corregido' })).resolves.toMatchObject({ status: 200, body: { descripcion: 'Corregido' } });
        expect((await eliminarGasto(1)).status).toBe(204);
      });

      it('eliminar es definitivo, baja el conteo del vehículo y después responde 404', async () => {
        expect((await ver(1)).body.registros.gastos).toBe(3);
        const eliminado = await eliminarGasto(2);
        expect(eliminado.status).toBe(204);
        expect(eliminado.text).toBe('');
        expect((await ver(1)).body.registros.gastos).toBe(2);
        expect((await gastos(1)).body.map((x: { id: number }) => x.id)).toEqual([1]);
        for (const respuesta of [await verGasto(2), await editarGasto(2, { valor: 1 }), await eliminarGasto(2)]) {
          expect(respuesta.status).toBe(404);
          expect(respuesta.body).toEqual({ codigo: 'GASTO_NO_ENCONTRADO', mensaje: 'No encontramos ese gasto en tu cuenta.' });
        }
      });

      it('la otra cuenta recibe 404 al leer, editar o eliminar, y el gasto no cambia', async () => {
        for (const respuesta of [await verGasto(1, 2), await editarGasto(1, { valor: 1, categoria_id: 6 }, 2), await eliminarGasto(1, 2), await gastos(1, 2)]) {
          expect(respuesta.status).toBe(404);
        }
        expect((await verGasto(1)).body).toMatchObject({ valor: 120000, categoria_id: 3 });
        expect(hasura.gastos).toHaveLength(2);
      });

      it('un id mal escrito responde 400 sin consultar Hasura', async () => {
        const antes = hasura.consultas.length;
        for (const id of ['abc', '0', '1.5', '99999999999']) {
          for (const respuesta of [await verGasto(id), await editarGasto(id, { valor: 1 }), await eliminarGasto(id)]) {
            expect(respuesta.status).toBe(400);
            expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'El número del gasto no es válido.' });
          }
        }
        expect(hasura.consultas).toHaveLength(antes);
      });
    });
  });

  describe('totales del mes en el detalle del vehículo (S06)', () => {
    beforeEach(async () => {
      expect((await registrarIngreso(1, { fecha: '2026-10-31', valor: 60000 })).status).toBe(201);
      expect((await registrarIngreso(1, { fecha: '2026-11-01', valor: 60000 })).status).toBe(201);
      expect((await registrarGasto(1, { fecha: '2026-10-15', valor: 20000, descripcion: 'Lavado', categoria_id: 2 })).status).toBe(201);
      expect((await registrarGasto(1, { fecha: '2026-11-20', valor: 5000, descripcion: 'Ahorro del día', categoria_id: 5 })).status).toBe(201);
      expect((await registrarGasto(1, { fecha: '2026-11-24', valor: 150000, descripcion: 'Llantas', categoria_id: 4 })).status).toBe(201);
    });

    it('suma solo los registros del mes pedido; el neto puede ser negativo', async () => {
      expect(await totales(1, '2026-11')).toEqual({ mes: '2026-11', ingresos: 60000, gastos: 155000, neto: -95000, registros: { ingresos: 1, gastos: 2 } });
      expect(await totales(1, '2026-10')).toEqual({ mes: '2026-10', ingresos: 60000, gastos: 20000, neto: 40000, registros: { ingresos: 1, gastos: 1 } });
      // Los cambios se ven al consultar otra vez: no se guardan totales.
      expect((await eliminarGasto(3)).status).toBe(204);
      expect(await totales(1, '2026-11')).toEqual({ mes: '2026-11', ingresos: 60000, gastos: 5000, neto: 55000, registros: { ingresos: 1, gastos: 1 } });
    });

    it('un mes sin registros suma cero, y sin mes son los del mes actual', async () => {
      expect(await totales(1, '2026-09')).toEqual({ mes: '2026-09', ingresos: 0, gastos: 0, neto: 0, registros: { ingresos: 0, gastos: 0 } });
      expect(await totales(2, '2026-11')).toEqual({ mes: '2026-11', ingresos: 0, gastos: 0, neto: 0, registros: { ingresos: 0, gastos: 0 } });
      expect((await ver(1)).body.totales.mes).toBe(mesActual());
    });

    it('un mes mal escrito responde 400 sin consultar Hasura, y la otra cuenta recibe 404', async () => {
      const antes = hasura.consultas.length;
      for (const mes of ['2026-13', '2026-1', '0000-01', 'noviembre', '', '2026-11&mes=2026-10']) {
        const respuesta = await desdeLaWeb(servidor().get(`/api/vehiculos/1?mes=${mes}`));
        expect(respuesta.status).toBe(400);
        expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'Escribe el mes como AAAA-MM.', campos: { mes: 'Escribe el mes como AAAA-MM.' } });
      }
      expect(hasura.consultas).toHaveLength(antes);
      const ajeno = await desdeLaWeb(servidor().get('/api/vehiculos/1?mes=2026-11'), 2);
      expect(ajeno.status).toBe(404);
      expect(ajeno.body.codigo).toBe('VEHICULO_NO_ENCONTRADO');
    });
  });

  describe('documentos (S05, S06 y S12)', () => {
    // «Hoy» queda fijo en el 28 de noviembre de 2026 en Bogotá, para que los
    // estados no dependan del día en que se corren las pruebas.
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-11-28T15:00:00Z'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    const vencimientos = async () => ((await listar()).body.vencimientos as { vehiculo: { placa: string }; tipo: string; estado: string; dias: number }[])
      .map((d) => [d.vehiculo.placa, d.tipo, d.estado, d.dias]);

    it('registra, lista, ve, edita y elimina; el detalle y la flota siguen cada cambio', async () => {
      const creado = await registrarDocumento(1, { tipo: 'TECNOMECANICA', nombre: '  Revisión 2026  ', vencimiento: '2026-12-05' });
      expect(creado.status).toBe(201);
      expect(creado.body).toEqual({ id: 2, vehiculo_id: 1, tipo: 'TECNOMECANICA', nombre: 'Revisión 2026', vencimiento: '2026-12-05', estado: 'POR_VENCER', dias: 7 });

      const lista = await documentos(1);
      expect(lista.status).toBe(200);
      expect(lista.body.map((d: { id: number; estado: string }) => [d.id, d.estado])).toEqual([[1, 'VIGENTE'], [2, 'POR_VENCER']]);

      const detalle = (await ver(1)).body;
      expect(detalle.registros.documentos).toBe(2);
      expect(detalle.documentos).toEqual({
        SOAT: { id: 1, vehiculo_id: 1, tipo: 'SOAT', nombre: 'SOAT de ejemplo', vencimiento: '2027-01-15', estado: 'VIGENTE', dias: 48 },
        TECNOMECANICA: creado.body,
      });
      expect(await vencimientos()).toEqual([['XYZ789', 'TECNOMECANICA', 'POR_VENCER', 7]]);
      expect((await listar()).body.vencimientos[0].vehiculo).toEqual({ id: 1, placa: 'XYZ789' });

      const visto = await verDocumento(2);
      expect(visto.body).toEqual({ ...creado.body, vehiculo: { id: 1, placa: 'XYZ789', tipo: 'TAXI', activo: true } });

      const editado = await editarDocumento(2, { vencimiento: '2027-12-05' });
      expect(editado.status).toBe(200);
      expect(editado.body).toMatchObject({ nombre: 'Revisión 2026', vencimiento: '2027-12-05', estado: 'VIGENTE', dias: 372 });
      expect(await vencimientos()).toEqual([]);

      expect((await eliminarDocumento(2)).status).toBe(204);
      expect((await ver(1)).body.registros.documentos).toBe(1);
      expect((await ver(1)).body.documentos.TECNOMECANICA).toBeNull();
      for (const respuesta of [await verDocumento(2), await editarDocumento(2, { nombre: 'X' }), await eliminarDocumento(2)]) {
        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toEqual({ codigo: 'DOCUMENTO_NO_ENCONTRADO', mensaje: 'No encontramos ese documento en tu cuenta.' });
      }
    });

    it('acepta un vencimiento pasado; uno renovado no avisa, y la flota pone primero el más atrasado', async () => {
      const viejo = await registrarDocumento(1, { tipo: 'SOAT', nombre: 'SOAT 2025', vencimiento: '2025-01-15' });
      expect(viejo.status).toBe(201);
      expect(viejo.body).toMatchObject({ estado: 'RENOVADO', dias: -682 });
      await registrarDocumento(2, { tipo: 'TECNOMECANICA', nombre: 'Revisión', vencimiento: '2026-12-13' });
      await registrarDocumento(2, { tipo: 'SOAT', nombre: 'SOAT vencido', vencimiento: '2026-11-25' });
      await registrarDocumento(1, { tipo: 'TECNOMECANICA', nombre: 'Revisión lejana', vencimiento: '2026-12-14' });
      expect(await vencimientos()).toEqual([
        ['ABC123', 'SOAT', 'VENCIDO', -3],
        ['ABC123', 'TECNOMECANICA', 'POR_VENCER', 15],
      ]);
      expect((await ver(1)).body.documentos.SOAT).toMatchObject({ id: 1, estado: 'VIGENTE' });
    });

    it('un vehículo desactivado no recibe documentos nuevos ni avisa en la flota, pero los suyos se editan y se eliminan', async () => {
      const creado = await registrarDocumento(2, { tipo: 'SOAT', nombre: 'SOAT vencido', vencimiento: '2026-11-25' });
      expect(await vencimientos()).toEqual([['ABC123', 'SOAT', 'VENCIDO', -3]]);
      expect((await editar(2, { activo: false })).status).toBe(200);
      expect(await vencimientos()).toEqual([]);
      await expect(registrarDocumento(2, { tipo: 'TECNOMECANICA', nombre: 'Revisión', vencimiento: '2027-01-01' })).resolves.toMatchObject({
        status: 409, body: { codigo: 'VEHICULO_INACTIVO', mensaje: 'Este vehículo está desactivado y no recibe nuevos documentos.' },
      });
      expect((await documentos(2)).body).toHaveLength(1);
      expect((await verDocumento(creado.body.id)).body.vehiculo).toMatchObject({ activo: false });
      expect((await editarDocumento(creado.body.id, { nombre: 'SOAT renovado', vencimiento: '2027-11-25' })).body).toMatchObject({ estado: 'VIGENTE' });
      expect((await eliminarDocumento(creado.body.id)).status).toBe(204);
    });

    it('valida cada campo con un mensaje claro y no acepta el vehículo en el body', async () => {
      const casos: Array<[object, Record<string, string>]> = [
        [{ tipo: 'PASE', nombre: 'X', vencimiento: '2027-01-15' }, { tipo: 'Elige SOAT o tecnomecánica.' }],
        [{ tipo: 'SOAT', nombre: '   ', vencimiento: '2027-01-15' }, { nombre: 'Escribe el nombre del documento.' }],
        [{ tipo: 'SOAT', nombre: 'x'.repeat(81), vencimiento: '2027-01-15' }, { nombre: 'El nombre tiene hasta 80 caracteres.' }],
        [{ tipo: 'SOAT', nombre: 'X', vencimiento: '2027-02-30' }, { vencimiento: 'Escribe una fecha válida.' }],
        [{ tipo: 'SOAT', nombre: 'X', vencimiento: '15/01/2027' }, { vencimiento: 'Escribe una fecha válida.' }],
        [{ tipo: 'SOAT', nombre: 'X', vencimiento: '2027-01-15T10:00:00Z' }, { vencimiento: 'Escribe una fecha válida.' }],
        [{ tipo: 'SOAT', nombre: 'X', vencimiento: '2027-01-15', vehiculo_id: 3 }, { vehiculo_id: 'Este campo no está permitido.' }],
      ];
      for (const [body, campos] of casos) {
        const respuesta = await registrarDocumento(1, body);
        expect(respuesta.status).toBe(400);
        expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'Revisa los datos marcados.', campos });
      }
      const nulo = await editarDocumento(1, { nombre: null });
      expect(nulo.status).toBe(400);
      expect(nulo.body.campos).toEqual({ nombre: 'Escribe el nombre del documento.' });
      expect(hasura.documentos).toHaveLength(1);
    });

    it('la otra cuenta recibe 404 y el documento no cambia; un id mal escrito responde 400 sin consultar Hasura', async () => {
      for (const respuesta of [await verDocumento(1, 2), await editarDocumento(1, { nombre: 'Ajeno' }, 2), await eliminarDocumento(1, 2)]) {
        expect(respuesta.status).toBe(404);
        expect(respuesta.body.codigo).toBe('DOCUMENTO_NO_ENCONTRADO');
      }
      await expect(documentos(1, 2)).resolves.toMatchObject({ status: 404, body: { codigo: 'VEHICULO_NO_ENCONTRADO' } });
      await expect(registrarDocumento(1, { tipo: 'SOAT', nombre: 'Ajeno', vencimiento: '2027-01-15' }, 2)).resolves.toMatchObject({ status: 404 });
      expect((await listar(2)).body.vencimientos).toEqual([]);
      expect(hasura.documentos).toEqual([{ id: 1, vehiculo_id: 1, tipo: 'SOAT', nombre: 'SOAT de ejemplo', vencimiento: '2027-01-15' }]);
      // La cuenta 1 ya pasó la revisión de cuenta activa, que se recuerda un minuto.
      expect((await documentos(1)).body).toHaveLength(1);

      const antes = hasura.consultas.length;
      for (const respuesta of [await verDocumento('abc'), await editarDocumento('0', { nombre: 'X' }), await eliminarDocumento('1.5')]) {
        expect(respuesta.status).toBe(400);
        expect(respuesta.body).toEqual({ codigo: 'DATOS_INVALIDOS', mensaje: 'El número del documento no es válido.' });
      }
      expect(hasura.consultas).toHaveLength(antes);
    });
  });

  it('sin sesión responde 401 en todas las rutas', async () => {
    const sinSesion = [
      desdeLaWeb(servidor().get('/api/vehiculos'), null),
      desdeLaWeb(servidor().get('/api/vehiculos/1'), null),
      desdeLaWeb(servidor().post('/api/vehiculos'), null).send(TAXI_NUEVO),
      desdeLaWeb(servidor().patch('/api/vehiculos/1'), null).send({ marca: 'X' }),
      desdeLaWeb(servidor().delete('/api/vehiculos/2'), null),
      desdeLaWeb(servidor().get('/api/ingresos/1'), null),
      desdeLaWeb(servidor().patch('/api/ingresos/1'), null).send({ nota: 'X' }),
      desdeLaWeb(servidor().delete('/api/ingresos/1'), null),
      desdeLaWeb(servidor().get('/api/vehiculos/1/gastos'), null),
      desdeLaWeb(servidor().post('/api/vehiculos/1/gastos'), null).send({ fecha: '2026-11-20', valor: 1, descripcion: 'X', categoria_id: 1 }),
      desdeLaWeb(servidor().get('/api/gastos/1'), null),
      desdeLaWeb(servidor().patch('/api/gastos/1'), null).send({ valor: 1 }),
      desdeLaWeb(servidor().delete('/api/gastos/1'), null),
      desdeLaWeb(servidor().get('/api/categorias'), null),
      desdeLaWeb(servidor().post('/api/categorias'), null).send({ nombre: 'X' }),
      desdeLaWeb(servidor().patch('/api/categorias/1'), null).send({ activo: false }),
      desdeLaWeb(servidor().get('/api/vehiculos/1/documentos'), null),
      desdeLaWeb(servidor().post('/api/vehiculos/1/documentos'), null).send({ tipo: 'SOAT', nombre: 'X', vencimiento: '2027-01-15' }),
      desdeLaWeb(servidor().get('/api/documentos/1'), null),
      desdeLaWeb(servidor().patch('/api/documentos/1'), null).send({ nombre: 'X' }),
      desdeLaWeb(servidor().delete('/api/documentos/1'), null),
    ];
    for (const peticion of sinSesion) {
      const respuesta = await peticion;
      expect(respuesta.status).toBe(401);
      expect(respuesta.body.codigo).toBe('SESION_REQUERIDA');
    }
    expect(await placas()).toEqual(['ABC123', 'XYZ789']);
    expect(hasura.gastos).toEqual([]);
    expect(hasura.categorias).toEqual(categorias());
    expect(hasura.documentos).toHaveLength(1);
  });

  it('la web-app puede enviar PATCH y DELETE: la verificación previa del navegador los permite', async () => {
    for (const metodo of ['PATCH', 'DELETE']) {
      const respuesta = await servidor()
        .options('/api/vehiculos/1')
        .set('Origin', WEB_APP_ORIGIN)
        .set('Access-Control-Request-Method', metodo)
        .set('Access-Control-Request-Headers', 'authorization, content-type');
      expect(respuesta.status).toBe(204);
      expect(respuesta.headers['access-control-allow-origin']).toBe(WEB_APP_ORIGIN);
      expect(respuesta.headers['access-control-allow-methods']).toContain(metodo);
    }
  });

  it('crear, editar o eliminar desde otro sitio responde 403, sin tocar los vehículos', async () => {
    const otroSitio = { Origin: 'https://otro-sitio.example', 'Sec-Fetch-Site': 'cross-site', Authorization: `Bearer ${token(1)}` };
    for (const peticion of [
      servidor().post('/api/vehiculos').send(TAXI_NUEVO),
      servidor().patch('/api/vehiculos/2').send({ marca: 'Desde otro sitio' }),
      servidor().delete('/api/vehiculos/2'),
      servidor().patch('/api/ingresos/1').send({ nota: 'Desde otro sitio' }),
      servidor().delete('/api/ingresos/1'),
      servidor().post('/api/vehiculos/1/gastos').send({ fecha: '2026-11-20', valor: 1, descripcion: 'X', categoria_id: 1 }),
      servidor().patch('/api/gastos/1').send({ valor: 1 }),
      servidor().delete('/api/gastos/1'),
      servidor().post('/api/categorias').send({ nombre: 'Desde otro sitio' }),
      servidor().patch('/api/categorias/1').send({ activo: false }),
      servidor().post('/api/vehiculos/1/documentos').send({ tipo: 'SOAT', nombre: 'X', vencimiento: '2027-01-15' }),
      servidor().patch('/api/documentos/1').send({ nombre: 'Desde otro sitio' }),
      servidor().delete('/api/documentos/1'),
    ]) {
      const respuesta = await peticion.set(otroSitio);
      expect(respuesta.status).toBe(403);
      expect(respuesta.body).toEqual({ codigo: 'ORIGEN_NO_PERMITIDO', mensaje: 'Esta acción solo se puede hacer desde la web-app.' });
    }
    expect((await ver(2)).body).toMatchObject({ marca: 'Vehículo de ejemplo' });
    expect(await placas()).toEqual(['ABC123', 'XYZ789']);
    expect(hasura.gastos).toEqual([]);
    expect(hasura.categorias).toEqual(categorias());
    expect(hasura.documentos).toEqual([{ id: 1, vehiculo_id: 1, tipo: 'SOAT', nombre: 'SOAT de ejemplo', vencimiento: '2027-01-15' }]);
  });

  // Sesión 18: core-service lee el vehículo y después guarda, en dos peticiones.
  // Aquí otra pestaña cambia el vehículo justo en medio, y la regla de la base
  // (en el simulado, la misma de la migración) rechaza lo que ya no corresponde.
  describe('reglas de la base al guardar (sesión 18)', () => {
    function despuesDe(operacion: string, cambio: (vehiculo: VehiculoSimulado) => void, vehiculoId: number) {
      const simulado = hasura as unknown as { responder(op: string, v: object): unknown };
      const original = simulado.responder.bind(hasura);
      vi.spyOn(simulado, 'responder').mockImplementation((op, v) => {
        const respuesta = original(op, v);
        if (op === operacion) cambio(hasura.vehiculos.find((x) => x.id === vehiculoId)!);
        return respuesta;
      });
    }

    it.each([
      ['un ingreso', 'VehiculoParaIngreso', () => registrarIngreso(1, { fecha: '2026-11-26', valor: 60000 })],
      ['un gasto', 'VehiculoParaGasto', () => registrarGasto(1, { fecha: '2026-11-20', valor: 85000, descripcion: 'Tanqueada', categoria_id: 1 })],
      ['un documento', 'VehiculoParaDocumento', () => registrarDocumento(1, { tipo: 'SOAT', nombre: 'SOAT 2027', vencimiento: '2027-12-01' })],
    ])('si el vehículo se desactiva mientras se registra %s, responde 409 y no lo guarda', async (_, lectura, registrar) => {
      const antes = { ingresos: hasura.ingresos.length, gastos: hasura.gastos.length, documentos: hasura.documentos.length };
      despuesDe(lectura, (vehiculo) => { vehiculo.activo = false; }, 1);

      await expect(registrar()).resolves.toMatchObject({ status: 409, body: { codigo: 'VEHICULO_INACTIVO' } });
      expect({ ingresos: hasura.ingresos.length, gastos: hasura.gastos.length, documentos: hasura.documentos.length }).toEqual(antes);
    });

    it('si el taxi pasa a particular mientras se registra su ingreso, responde 409 VEHICULO_CAMBIO y no lo guarda', async () => {
      const antes = hasura.ingresos.length;
      despuesDe('VehiculoParaIngreso', (vehiculo) => {
        Object.assign(vehiculo, { tipo: 'PARTICULAR', cuota_diaria: null, conductor: null });
      }, 1);

      await expect(registrarIngreso(1, { fecha: '2026-11-26', valor: 60000 })).resolves.toMatchObject({
        status: 409,
        body: { codigo: 'VEHICULO_CAMBIO', mensaje: 'El vehículo cambió mientras guardabas. Vuelve a cargar la página e inténtalo otra vez.' },
      });
      expect(hasura.ingresos).toHaveLength(antes);
    });

    it('si la cuota cambia mientras se edita otro campo o se desactiva, se conserva la nueva', async () => {
      despuesDe('VehiculoDeLaCuenta', (vehiculo) => { vehiculo.cuota_diaria = 65000; }, 1);

      expect((await editar(1, { conductor: 'Otro conductor' })).body).toMatchObject({ conductor: 'Otro conductor', cuota_diaria: 65000 });
      hasura.vehiculos.find((x) => x.id === 1)!.cuota_diaria = 60000;
      expect((await editar(1, { activo: false })).body).toMatchObject({ activo: false, cuota_diaria: 65000 });
    });
  });
});
