import { readHasuraConfig } from './hasura.config.js';

const URL_DE_PRUEBA = 'https://proyecto-de-prueba.hasura.app/v1/graphql';

describe('readHasuraConfig', () => {
  it('devuelve null si falta la dirección o el secreto', () => {
    expect(readHasuraConfig({})).toBeNull();
    expect(readHasuraConfig({ HASURA_GRAPHQL_URL: URL_DE_PRUEBA })).toBeNull();
    expect(
      readHasuraConfig({
        HASURA_GRAPHQL_URL: URL_DE_PRUEBA,
        HASURA_ADMIN_SECRET: '  ',
      }),
    ).toBeNull();
  });

  it('en producción, detiene el arranque y dice qué variable falta, sin mostrar valores', () => {
    const produccion = { NODE_ENV: 'production' };
    expect(() => readHasuraConfig(produccion)).toThrow(
      'Falta HASURA_GRAPHQL_URL y HASURA_ADMIN_SECRET: en producción core-service no arranca sin la conexión a Hasura.',
    );
    expect(() =>
      readHasuraConfig({ ...produccion, HASURA_GRAPHQL_URL: URL_DE_PRUEBA }),
    ).toThrow(/^Falta HASURA_ADMIN_SECRET:/);
    expect(() =>
      readHasuraConfig({ ...produccion, HASURA_ADMIN_SECRET: 'secreto' }),
    ).toThrow(/^Falta HASURA_GRAPHQL_URL:/);
  });

  it('en producción exige https, para no enviar el secreto sin cifrar', () => {
    const base = { HASURA_ADMIN_SECRET: 'secreto', NODE_ENV: 'production' };
    expect(() =>
      readHasuraConfig({ ...base, HASURA_GRAPHQL_URL: 'http://proyecto.hasura.app/v1/graphql' }),
    ).toThrow('HASURA_GRAPHQL_URL debe empezar por https://');
    expect(readHasuraConfig({ ...base, HASURA_GRAPHQL_URL: URL_DE_PRUEBA })?.url).toBe(URL_DE_PRUEBA);

    // En desarrollo se acepta http, como en el Hasura falso del recorrido del navegador.
    const local = 'http://localhost:8099/v1/graphql';
    expect(
      readHasuraConfig({ HASURA_ADMIN_SECRET: 'secreto', HASURA_GRAPHQL_URL: local })?.url,
    ).toBe(local);
  });

  it('usa 5000 ms de tiempo límite si no se indica otro', () => {
    expect(
      readHasuraConfig({
        HASURA_GRAPHQL_URL: URL_DE_PRUEBA,
        HASURA_ADMIN_SECRET: 'secreto',
      }),
    ).toEqual({
      url: URL_DE_PRUEBA,
      adminSecret: 'secreto',
      timeoutMs: 5000,
    });
  });

  it('rechaza una dirección o un tiempo límite mal escritos', () => {
    const base = {
      HASURA_GRAPHQL_URL: URL_DE_PRUEBA,
      HASURA_ADMIN_SECRET: 'secreto',
    };

    expect(() =>
      readHasuraConfig({ ...base, HASURA_GRAPHQL_URL: 'proyecto.hasura.app' }),
    ).toThrow('HASURA_GRAPHQL_URL no es una dirección válida');
    expect(() =>
      readHasuraConfig({ ...base, HASURA_TIMEOUT_MS: 'cinco segundos' }),
    ).toThrow('HASURA_TIMEOUT_MS debe ser un número entero');
    expect(() => readHasuraConfig({ ...base, HASURA_TIMEOUT_MS: '0' })).toThrow(
      'HASURA_TIMEOUT_MS debe ser un número entero',
    );
  });
});
