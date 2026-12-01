-- Reglas que la base revisa en el mismo momento en que guarda (sesión 18,
-- semana 8 de la cartilla: reglas y concurrencia).
--
-- core-service ya revisa estas reglas antes de guardar, para responder con un
-- mensaje claro. Pero revisar y después guardar son dos pasos: si en medio
-- otra petición desactiva el vehículo o le cambia el tipo, el registro nuevo
-- entraría igual. Estas funciones repiten la revisión dentro de la misma
-- transacción que guarda.
--
-- «for share» bloquea la fila del vehículo mientras se guarda el registro, y
-- desactivarlo o cambiarle el tipo espera ese bloqueo (y al revés). Así las
-- dos operaciones quedan en orden: o el registro entra primero, o se rechaza.
--
-- Rechazan con el código de PostgreSQL de una restricción de revisión
-- (check_violation) y el nombre de la regla entre comillas después de la
-- palabra «constraint». Hasura muestra el mensaje de PostgreSQL solo en ese
-- tipo de errores, y core-service toma de él el nombre de la regla.

-- Un vehículo desactivado no recibe ingresos, gastos ni documentos nuevos.
create function exigir_vehiculo_activo() returns trigger
language plpgsql as $$
declare
  activo_ahora boolean;
begin
  -- Se bloquea la fila buscándola solo por su id: con la condición en el
  -- where, PostgreSQL no esperaría a quien la está desactivando.
  select activo into activo_ahora from vehiculos where id = new.vehiculo_id for share;
  if activo_ahora is false then
    raise exception using
      errcode = 'check_violation',
      message = 'El vehículo está desactivado: rechazado por el constraint "vehiculo_activo_al_registrar".';
  end if;
  return new;
end;
$$;

create trigger ingresos_vehiculo_activo before insert on ingresos
  for each row execute function exigir_vehiculo_activo();
create trigger gastos_vehiculo_activo before insert on gastos
  for each row execute function exigir_vehiculo_activo();
create trigger documentos_vehiculo_activo before insert on documentos
  for each row execute function exigir_vehiculo_activo();

-- El ingreso corresponde al tipo de su vehículo: TAXI para un taxi, INDRIVE
-- para un particular habilitado para inDrive.
create function exigir_ingreso_segun_vehiculo() returns trigger
language plpgsql as $$
declare
  vehiculo record;
begin
  select tipo, habilitado_indrive into vehiculo from vehiculos where id = new.vehiculo_id for share;
  if found and not ((new.tipo = 'TAXI' and vehiculo.tipo = 'TAXI')
      or (new.tipo = 'INDRIVE' and vehiculo.tipo = 'PARTICULAR' and vehiculo.habilitado_indrive)) then
    raise exception using
      errcode = 'check_violation',
      message = 'El ingreso no corresponde al tipo del vehículo: rechazado por el constraint "ingreso_segun_tipo_de_vehiculo".';
  end if;
  return new;
end;
$$;

create trigger ingresos_segun_vehiculo before insert on ingresos
  for each row execute function exigir_ingreso_segun_vehiculo();

-- Un vehículo con ingresos no cambia de tipo ni deja de estar habilitado para
-- inDrive si alguno de sus ingresos dejaría de corresponderle.
create function exigir_tipo_con_ingresos() returns trigger
language plpgsql as $$
begin
  if exists (
    select 1 from ingresos
    where vehiculo_id = new.id
      and not ((tipo = 'TAXI' and new.tipo = 'TAXI')
        or (tipo = 'INDRIVE' and new.tipo = 'PARTICULAR' and new.habilitado_indrive))
  ) then
    raise exception using
      errcode = 'check_violation',
      message = 'El vehículo tiene ingresos de su tipo: rechazado por el constraint "tipo_con_ingresos".';
  end if;
  return new;
end;
$$;

create trigger vehiculos_tipo_con_ingresos before update of tipo, habilitado_indrive on vehiculos
  for each row execute function exigir_tipo_con_ingresos();
