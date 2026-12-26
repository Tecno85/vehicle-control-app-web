// Operaciones fijas de los gastos (S04 y S11). Todas filtran por la cuenta a
// través del vehículo: un gasto de otra cuenta no aparece, no cambia ni se
// elimina. Cada gasto trae su categoría, para mostrar su nombre actual.

const CAMPOS = 'id vehiculo_id categoria_id fecha valor descripcion ingreso_id categoria { id nombre activo }';

export const VEHICULO_PARA_GASTO = `query VehiculoParaGasto($id: Int!, $usuarioId: Int!) {
  vehiculos(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }) {
    id activo
  }
}`;

export const CREAR_GASTO = `mutation CrearGasto($gasto: gastos_insert_input!) {
  insert_gastos_one(object: $gasto) { ${CAMPOS} }
}`;

export const GASTOS_DEL_VEHICULO = `query GastosDelVehiculo($id: Int!, $usuarioId: Int!) {
  vehiculos(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }) {
    gastos(order_by: [{ fecha: desc }, { id: desc }]) { ${CAMPOS} }
  }
}`;

export const GASTO_DE_LA_CUENTA = `query GastoDeLaCuenta($id: Int!, $usuarioId: Int!) {
  gastos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    ${CAMPOS}
    vehiculo { id placa tipo activo }
  }
}`;

export const ACTUALIZAR_GASTO = `mutation ActualizarGasto($id: Int!, $usuarioId: Int!, $cambios: gastos_set_input!) {
  update_gastos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }, _set: $cambios) {
    returning { ${CAMPOS} }
  }
}`;

// El ahorro que creó un ingreso no se elimina aparte: se cambia desde su ingreso.
export const ELIMINAR_GASTO = `mutation EliminarGasto($id: Int!, $usuarioId: Int!) {
  delete_gastos(where: { id: { _eq: $id }, ingreso_id: { _is_null: true }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    affected_rows
  }
}`;
