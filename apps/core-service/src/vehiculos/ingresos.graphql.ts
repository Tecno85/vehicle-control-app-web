export const VEHICULO_PARA_INGRESO = `query VehiculoParaIngreso($id: Int!, $usuarioId: Int!) {
  vehiculos(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }) {
    id activo tipo habilitado_indrive cuota_diaria
  }
}`;

export const CREAR_INGRESO = `mutation CrearIngreso($ingreso: ingresos_insert_input!) {
  insert_ingresos_one(object: $ingreso) {
    id vehiculo_id tipo fecha valor cuota_referencia motivo nota
  }
}`;

export const INGRESOS_DEL_VEHICULO = `query IngresosDelVehiculo($id: Int!, $usuarioId: Int!) {
  vehiculos(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }) {
    ingresos(order_by: [{ fecha: desc }, { id: desc }]) {
      id vehiculo_id tipo fecha valor cuota_referencia motivo nota
    }
  }
}`;

// Las tres operaciones de un ingreso filtran por la cuenta a través de su
// vehículo: un ingreso de otra cuenta no aparece, no cambia ni se elimina.
export const INGRESO_DE_LA_CUENTA = `query IngresoDeLaCuenta($id: Int!, $usuarioId: Int!) {
  ingresos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    id vehiculo_id tipo fecha valor cuota_referencia motivo nota
    vehiculo { id placa tipo activo }
  }
}`;

export const ACTUALIZAR_INGRESO = `mutation ActualizarIngreso($id: Int!, $usuarioId: Int!, $cambios: ingresos_set_input!) {
  update_ingresos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }, _set: $cambios) {
    returning { id vehiculo_id tipo fecha valor cuota_referencia motivo nota }
  }
}`;

export const ELIMINAR_INGRESO = `mutation EliminarIngreso($id: Int!, $usuarioId: Int!) {
  delete_ingresos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    affected_rows
  }
}`;
