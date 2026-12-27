// Operaciones fijas de las categorías de gasto (S09). Todas filtran por el
// usuario_id de la sesión: una categoría de otra cuenta no aparece ni cambia.

const CAMPOS = 'id nombre activo es_ahorro_prima';

export const CATEGORIAS_DE_LA_CUENTA = `query CategoriasDeLaCuenta($usuarioId: Int!) {
  categorias_gasto(where: { usuario_id: { _eq: $usuarioId } }, order_by: [{ nombre: asc }, { id: asc }]) {
    ${CAMPOS}
  }
}`;

export const CATEGORIA_DE_LA_CUENTA = `query CategoriaDeLaCuenta($id: Int!, $usuarioId: Int!) {
  categorias_gasto(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }) {
    ${CAMPOS}
  }
}`;

export const CREAR_CATEGORIA = `mutation CrearCategoria($categoria: categorias_gasto_insert_input!) {
  insert_categorias_gasto_one(object: $categoria) { ${CAMPOS} }
}`;

export const ACTUALIZAR_CATEGORIA = `mutation ActualizarCategoria($id: Int!, $usuarioId: Int!, $cambios: categorias_gasto_set_input!) {
  update_categorias_gasto(where: { id: { _eq: $id }, usuario_id: { _eq: $usuarioId } }, _set: $cambios) {
    returning { ${CAMPOS} }
  }
}`;
