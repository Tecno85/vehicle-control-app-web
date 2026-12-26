-- Prueba de las reglas de la base (hallazgo LOW-3 de la auditoría de la sesión 25). La revisión
-- automática la corre en un PostgreSQL vacío, después de aplicar las migraciones en orden.
--
-- core-service reconoce cada rechazo por el nombre que aparece en el mensaje de PostgreSQL,
-- después de la palabra «constraint», y responde con un aviso claro. Si una migración cambia
-- un nombre, core-service respondería un 503 genérico: esta prueba falla antes. Los nombres
-- que se esperan aquí son los de los servicios de apps/core-service/src/vehiculos/ y de
-- reglas-de-la-base.ts; si cambian allá, cambian aquí.
--
-- No prueba dos transacciones a la vez (eso fue la prueba de la sesión 18) ni que Hasura
-- repita el mensaje: solo que la base rechace con el nombre esperado.
--
-- Se corre con: psql -v ON_ERROR_STOP=1 -f infra/hasura/prueba-reglas.sql

-- Los mensajes, en inglés, como los da Neon: un PostgreSQL instalado en español escribe
-- «viola restricción de unicidad «…»» en lugar de «constraint "…"». Cambiarlo pide un
-- usuario administrador de la base, como el de la revisión automática.
set lc_messages to 'C';

-- Ejecuta la instrucción y exige que la base la rechace con el nombre esperado. Si la guarda,
-- o la rechaza por otro motivo, detiene la prueba con el error. El rechazo deshace solo esa
-- instrucción.
create function pg_temp.exigir_rechazo(instruccion text, nombre text) returns void
language plpgsql as $$
begin
  begin
    execute instruccion;
  exception when others then
    if sqlerrm like '%constraint "' || nombre || '"%' then
      raise notice 'Rechazada por "%": %', nombre, instruccion;
      return;
    end if;
    raise exception 'Se esperaba el rechazo por "%", pero llegó: % (%)', nombre, sqlerrm, instruccion;
  end;
  raise exception 'Se esperaba el rechazo por "%", pero se guardó: %', nombre, instruccion;
end;
$$;

-- Datos ficticios: una cuenta con un taxi, un particular con inDrive, uno sin inDrive y uno
-- desactivado, y otra cuenta con la misma placa del taxi.
insert into usuarios (nombre, correo, contrasena_hash) values
  ('Titular de la prueba', 'titular@prueba.test', 'sin-contrasena'),
  ('Otra cuenta', 'otra@prueba.test', 'sin-contrasena');

insert into vehiculos (usuario_id, placa, marca, modelo, tipo, habilitado_indrive, conductor, cuota_diaria, activo)
select u.id, v.placa, 'Marca', 'Modelo', v.tipo, v.indrive, v.conductor, v.cuota, v.activo
from usuarios u
cross join (values
  ('TAXI01', 'TAXI', false, 'Conductor', 60000, true),
  ('INDR01', 'PARTICULAR', true, null, null, true),
  ('PART01', 'PARTICULAR', false, null, null, true),
  ('INAC01', 'TAXI', false, null, 60000, false)
) as v (placa, tipo, indrive, conductor, cuota, activo)
where u.correo = 'titular@prueba.test';

-- La misma placa en otra cuenta sí se acepta.
insert into vehiculos (usuario_id, placa, marca, modelo, tipo, cuota_diaria)
select id, 'TAXI01', 'Marca', 'Modelo', 'TAXI', 50000 from usuarios where correo = 'otra@prueba.test';

insert into categorias_gasto (usuario_id, nombre)
select id, 'Combustible' from usuarios where correo = 'titular@prueba.test';
insert into categorias_gasto (usuario_id, nombre, es_ahorro_prima)
select id, 'Ahorro prima conductor', true from usuarios where correo = 'titular@prueba.test';

-- Un registro de cada tipo, cada uno en su vehículo, para probar la eliminación por separado.
insert into ingresos (vehiculo_id, tipo, fecha, valor, cuota_referencia)
select id, 'TAXI', date '2026-12-01', 60000, 60000 from vehiculos where placa = 'TAXI01' and cuota_diaria = 60000;
insert into ingresos (vehiculo_id, tipo, fecha, valor)
select id, 'INDRIVE', date '2026-12-01', 85000 from vehiculos where placa = 'INDR01';
insert into gastos (vehiculo_id, categoria_id, fecha, valor, descripcion)
select v.id, c.id, date '2026-12-01', 5000, 'Gasto de prueba'
from vehiculos v cross join categorias_gasto c where v.placa = 'PART01' and c.nombre = 'Combustible';

create temporary table ids as
select
  (select id from vehiculos where placa = 'TAXI01' and cuota_diaria = 60000) as taxi,
  (select id from vehiculos where placa = 'INDR01') as indrive,
  (select id from vehiculos where placa = 'PART01') as particular,
  (select id from vehiculos where placa = 'INAC01') as inactivo,
  (select id from usuarios where correo = 'titular@prueba.test') as titular,
  (select id from categorias_gasto where nombre = 'Combustible') as categoria;

-- Un documento en un vehículo sin otros registros, para la eliminación.
insert into vehiculos (usuario_id, placa, marca, modelo, tipo)
select titular, 'DOCU01', 'Marca', 'Modelo', 'PARTICULAR' from ids;
insert into documentos (vehiculo_id, tipo, nombre, vencimiento)
select id, 'SOAT', 'SOAT de prueba', date '2027-06-30' from vehiculos where placa = 'DOCU01';

do $$
declare
  i ids%rowtype;
begin
  select * into i from ids;

  -- Restricciones únicas (VehiculosService, IngresosService y CategoriasService).
  perform pg_temp.exigir_rechazo(format(
    $q$insert into vehiculos (usuario_id, placa, marca, modelo, tipo) values (%s, 'TAXI01', 'Marca', 'Modelo', 'PARTICULAR')$q$,
    i.titular), 'vehiculos_usuario_id_placa_key');
  perform pg_temp.exigir_rechazo(format(
    $q$insert into ingresos (vehiculo_id, tipo, fecha, valor, cuota_referencia) values (%s, 'TAXI', date '2026-12-01', 60000, 60000)$q$,
    i.taxi), 'ingresos_vehiculo_id_fecha_key');
  perform pg_temp.exigir_rechazo(format(
    $q$insert into categorias_gasto (usuario_id, nombre) values (%s, 'COMBUSTIBLE')$q$,
    i.titular), 'categorias_gasto_usuario_nombre_key');

  -- Un vehículo con registros no se elimina (VehiculosService.eliminar).
  perform pg_temp.exigir_rechazo(format('delete from vehiculos where id = %s', i.taxi), 'ingresos_vehiculo_id_fkey');
  perform pg_temp.exigir_rechazo(format('delete from vehiculos where id = %s', i.particular), 'gastos_vehiculo_id_fkey');
  perform pg_temp.exigir_rechazo(
    $q$delete from vehiculos where placa = 'DOCU01'$q$, 'documentos_vehiculo_id_fkey');

  -- Un vehículo desactivado no recibe registros nuevos (vehiculo_activo_al_registrar).
  perform pg_temp.exigir_rechazo(format(
    $q$insert into ingresos (vehiculo_id, tipo, fecha, valor, cuota_referencia) values (%s, 'TAXI', date '2026-12-02', 60000, 60000)$q$,
    i.inactivo), 'vehiculo_activo_al_registrar');
  perform pg_temp.exigir_rechazo(format(
    $q$insert into gastos (vehiculo_id, categoria_id, fecha, valor, descripcion) values (%s, %s, date '2026-12-02', 5000, 'Gasto')$q$,
    i.inactivo, i.categoria), 'vehiculo_activo_al_registrar');
  perform pg_temp.exigir_rechazo(format(
    $q$insert into documentos (vehiculo_id, tipo, nombre, vencimiento) values (%s, 'SOAT', 'SOAT', date '2027-01-31')$q$,
    i.inactivo), 'vehiculo_activo_al_registrar');

  -- El ingreso corresponde al tipo de su vehículo (ingreso_segun_tipo_de_vehiculo).
  perform pg_temp.exigir_rechazo(format(
    $q$insert into ingresos (vehiculo_id, tipo, fecha, valor) values (%s, 'INDRIVE', date '2026-12-02', 85000)$q$,
    i.taxi), 'ingreso_segun_tipo_de_vehiculo');
  perform pg_temp.exigir_rechazo(format(
    $q$insert into ingresos (vehiculo_id, tipo, fecha, valor, cuota_referencia) values (%s, 'TAXI', date '2026-12-02', 60000, 60000)$q$,
    i.indrive), 'ingreso_segun_tipo_de_vehiculo');
  perform pg_temp.exigir_rechazo(format(
    $q$insert into ingresos (vehiculo_id, tipo, fecha, valor) values (%s, 'INDRIVE', date '2026-12-02', 85000)$q$,
    i.particular), 'ingreso_segun_tipo_de_vehiculo');

  -- Un vehículo con ingresos no cambia de tipo ni pierde inDrive (tipo_con_ingresos).
  perform pg_temp.exigir_rechazo(format(
    $q$update vehiculos set tipo = 'PARTICULAR', conductor = null, cuota_diaria = null where id = %s$q$,
    i.taxi), 'tipo_con_ingresos');
  perform pg_temp.exigir_rechazo(format(
    'update vehiculos set habilitado_indrive = false where id = %s', i.indrive), 'tipo_con_ingresos');

  -- El ahorro para la prima: una categoría por cuenta y un ahorro por ingreso, de un ingreso que exista.
  perform pg_temp.exigir_rechazo(format(
    $q$insert into categorias_gasto (usuario_id, nombre, es_ahorro_prima) values (%s, 'Otro ahorro', true)$q$,
    i.titular), 'categorias_gasto_ahorro_prima_key');
  insert into gastos (vehiculo_id, categoria_id, fecha, valor, descripcion, ingreso_id)
  select i.taxi, c.id, n.fecha, 5000, 'Ahorro', n.id
  from ingresos n, categorias_gasto c where n.vehiculo_id = i.taxi and c.es_ahorro_prima;
  perform pg_temp.exigir_rechazo(
    'insert into gastos (vehiculo_id, categoria_id, fecha, valor, descripcion, ingreso_id)
     select vehiculo_id, categoria_id, fecha, valor, descripcion, ingreso_id from gastos where ingreso_id is not null',
    'gastos_ingreso_id_key');
  perform pg_temp.exigir_rechazo(format(
    $q$insert into gastos (vehiculo_id, categoria_id, fecha, valor, descripcion, ingreso_id) values (%s, %s, date '2026-12-02', 5000, 'Ahorro', 0)$q$,
    i.taxi, i.categoria), 'gastos_ingreso_id_fkey');

  -- Al eliminar el ingreso se elimina su ahorro, y solo ese gasto.
  delete from ingresos where vehiculo_id = i.taxi;
  if exists (select 1 from gastos where vehiculo_id = i.taxi) or not exists (select 1 from gastos where vehiculo_id = i.particular) then
    raise exception 'Eliminar el ingreso debía eliminar su ahorro y ningún otro gasto.';
  end if;
end;
$$;

\echo 'Las reglas de la base rechazaron los 17 casos con el nombre que espera core-service.'
