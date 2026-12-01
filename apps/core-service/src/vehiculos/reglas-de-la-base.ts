// Nombres de las reglas que la base revisa en el mismo momento en que guarda
// (migración reglas_concurrencia, sesión 18). Los servicios revisan lo mismo
// antes, para responder con un mensaje claro; estas reglas atrapan lo que cambia
// en medio, por ejemplo un vehículo que se desactiva mientras se guarda un gasto.
export const VEHICULO_ACTIVO_AL_REGISTRAR = 'vehiculo_activo_al_registrar';
export const INGRESO_SEGUN_TIPO = 'ingreso_segun_tipo_de_vehiculo';
export const TIPO_CON_INGRESOS = 'tipo_con_ingresos';
