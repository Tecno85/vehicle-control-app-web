// Operaciones fijas de los documentos (S05, S06 y S12). Todas filtran por la
// cuenta a través del vehículo: un documento de otra cuenta no aparece, no
// cambia ni se elimina. El estado no se guarda: se calcula con los documentos
// del mismo vehículo, por eso varias consultas traen también los demás.

const CAMPOS = 'id vehiculo_id tipo nombre vencimiento';
const OTROS = 'documentos { id tipo vencimiento }';

export const VEHICULO_PARA_DOCUMENTO = `query VehiculoParaDocumento($id: Int!, $usuarioId: Int!) {
  vehiculos(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }) {
    id activo ${OTROS}
  }
}`;

export const CREAR_DOCUMENTO = `mutation CrearDocumento($documento: documentos_insert_input!) {
  insert_documentos_one(object: $documento) { ${CAMPOS} }
}`;

export const DOCUMENTOS_DEL_VEHICULO = `query DocumentosDelVehiculo($id: Int!, $usuarioId: Int!) {
  vehiculos(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }) {
    documentos(order_by: [{ vencimiento: desc }, { id: desc }]) { ${CAMPOS} }
  }
}`;

export const DOCUMENTO_DE_LA_CUENTA = `query DocumentoDeLaCuenta($id: Int!, $usuarioId: Int!) {
  documentos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    ${CAMPOS}
    vehiculo { id placa tipo activo ${OTROS} }
  }
}`;

export const ACTUALIZAR_DOCUMENTO = `mutation ActualizarDocumento($id: Int!, $usuarioId: Int!, $cambios: documentos_set_input!) {
  update_documentos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }, _set: $cambios) {
    returning { ${CAMPOS} }
  }
}`;

export const ELIMINAR_DOCUMENTO = `mutation EliminarDocumento($id: Int!, $usuarioId: Int!) {
  delete_documentos(where: { id: { _eq: $id }, vehiculo: { usuario_id: { _eq: $usuarioId } } }) {
    affected_rows
  }
}`;

// Los documentos de los vehículos activos de la cuenta, para los próximos
// vencimientos de la flota. Un vehículo desactivado no cuenta, como en los conteos.
export const DOCUMENTOS_DE_LA_FLOTA = `query DocumentosDeLaFlota($usuarioId: Int!) {
  vehiculos(where: { usuario_id: { _eq: $usuarioId }, activo: { _eq: true } }) {
    id placa
    documentos { ${CAMPOS} }
  }
}`;
