import { readFileSync } from 'node:fs';

// La web habla solo con core-service, que entra a Hasura con el secreto. Si la
// metadata del repositorio diera permisos a algún rol, alguien podría leer o
// cambiar datos sin pasar por core-service. Esta prueba vigila el archivo que
// se importa en Hasura Cloud; no revisa la configuración del proyecto en la nube.
const metadata: unknown = JSON.parse(
  readFileSync(new URL('../../../../infra/hasura/metadata/metadata.json', import.meta.url), 'utf8'),
);

// Las rutas de todas las claves de permisos («select_permissions», etc.).
function permisos(valor: unknown, ruta = ''): string[] {
  if (Array.isArray(valor)) return valor.flatMap((v, i) => permisos(v, `${ruta}[${i}]`));
  if (typeof valor !== 'object' || valor === null) return [];
  return Object.entries(valor).flatMap(([clave, v]) => [
    ...(clave.endsWith('permissions') ? [`${ruta}.${clave}`] : []),
    ...permisos(v, `${ruta}.${clave}`),
  ]);
}

describe('metadata de Hasura', () => {
  it('publica las siete tablas sin permisos para ningún rol: solo entra quien tiene el secreto', () => {
    const tablas = (metadata as { metadata: { sources: Array<{ tables: Array<{ table: { name: string } }> }> } })
      .metadata.sources.flatMap((s) => s.tables.map((t) => t.table.name));
    expect(tablas.sort()).toEqual(['categorias_gasto', 'documentos', 'gastos', 'ingresos', 'sesiones', 'usuarios', 'vehiculos']);
    expect(permisos(metadata)).toEqual([]);
  });
});
