// «gastos» es el ahorro para la prima que creó el ingreso: uno o ninguno.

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
      id vehiculo_id tipo fecha valor cuota_referencia motivo nota gastos { valor }
    }
  }
}`;

// Las tres operaciones de un ingreso filtran por la cuenta a través de su
// vehículo: un ingreso de otra cuenta no aparece, no cambia ni se elimina.
export const INGRESO_DE_LA_CUENTA = `query IngresoDeLaCuenta($id: Int!, $usuarioId: Int!) {
  ingresos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    id vehiculo_id tipo fecha valor cuota_referencia motivo nota creado_en gastos { valor }
    vehiculo { id placa tipo activo }
  }
}`;

// La categoría del ahorro para la prima, si está activa, y los ahorros que el
// vehículo ya tiene ese día.
export const AHORRO_DEL_DIA = `query AhorroDelDia($vehiculoId: Int!, $usuarioId: Int!, $fecha: date!) {
  categorias_gasto(where: { usuario_id: { _eq: $usuarioId }, es_ahorro_prima: { _eq: true }, activo: { _eq: true } }) { id }
  gastos(where: {
    vehiculo_id: { _eq: $vehiculoId }, vehiculo: { usuario_id: { _eq: $usuarioId } },
    fecha: { _eq: $fecha }, categoria: { es_ahorro_prima: { _eq: true } }
  }) { id }
}`;

// Hasura hace los cuatro pasos en orden y en una sola transacción: si uno
// falla, no cambia ni el ingreso ni su ahorro. «$ahorro» va vacío cuando no hay
// que crearlo.
export const ACTUALIZAR_INGRESO = `mutation ActualizarIngreso(
  $id: Int!, $usuarioId: Int!, $cambios: ingresos_set_input!, $fecha: date!, $quitarAhorro: Boolean!, $ahorro: [gastos_insert_input!]!
) {
  update_ingresos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }, _set: $cambios) {
    returning { id vehiculo_id tipo fecha valor cuota_referencia motivo nota }
  }
  delete_gastos(where: { ingreso_id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) @include(if: $quitarAhorro) {
    affected_rows
  }
  update_gastos(where: { ingreso_id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }, _set: { fecha: $fecha }) {
    affected_rows
  }
  insert_gastos(objects: $ahorro) {
    affected_rows
  }
}`;

export const ELIMINAR_INGRESO = `mutation EliminarIngreso($id: Int!, $usuarioId: Int!) {
  delete_ingresos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    affected_rows
  }
}`;
