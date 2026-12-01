-- Deshace las reglas de la sesión 18. No cambia tablas ni datos: core-service
-- vuelve a revisar estas reglas solo antes de guardar.

drop trigger vehiculos_tipo_con_ingresos on vehiculos;
drop trigger ingresos_segun_vehiculo on ingresos;
drop trigger documentos_vehiculo_activo on documentos;
drop trigger gastos_vehiculo_activo on gastos;
drop trigger ingresos_vehiculo_activo on ingresos;
drop function exigir_tipo_con_ingresos();
drop function exigir_ingreso_segun_vehiculo();
drop function exigir_vehiculo_activo();
