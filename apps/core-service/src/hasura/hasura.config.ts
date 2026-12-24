export interface HasuraConfig {
  url: string;
  adminSecret: string;
  timeoutMs: number;
}

export const HASURA_CONFIG = Symbol('HASURA_CONFIG');

const DEFAULT_TIMEOUT_MS = 5000;

// En desarrollo, sin URL o sin secreto devuelve null: core-service arranca igual
// y el cliente avisa que Hasura no está configurado cuando alguien lo usa.
// Publicado (NODE_ENV=production), no arranca, para que la falta se vea al
// desplegar y no cuando alguien intente ingresar. Un valor mal escrito también
// detiene el arranque para que se corrija.
export function readHasuraConfig(env: NodeJS.ProcessEnv): HasuraConfig | null {
  const url = env.HASURA_GRAPHQL_URL?.trim();
  const adminSecret = env.HASURA_ADMIN_SECRET?.trim();
  if (!url || !adminSecret) {
    if (env.NODE_ENV === 'production') {
      const faltan = [!url && 'HASURA_GRAPHQL_URL', !adminSecret && 'HASURA_ADMIN_SECRET'];
      throw new Error(
        `Falta ${faltan.filter(Boolean).join(' y ')}: en producción core-service no arranca sin la conexión a Hasura.`,
      );
    }
    return null;
  }

  if (!URL.canParse(url) || !/^https?:$/.test(new URL(url).protocol)) {
    throw new Error(
      'HASURA_GRAPHQL_URL no es una dirección válida: debe empezar por https:// o http://.',
    );
  }
  // El secreto de administración viaja en cada consulta: publicado, nunca sin cifrar.
  if (env.NODE_ENV === 'production' && new URL(url).protocol !== 'https:') {
    throw new Error(
      'HASURA_GRAPHQL_URL debe empezar por https://: en producción core-service no envía el secreto sin cifrar.',
    );
  }

  const timeoutText = env.HASURA_TIMEOUT_MS?.trim();
  const timeoutMs = timeoutText ? Number(timeoutText) : DEFAULT_TIMEOUT_MS;
  if (!Number.isInteger(timeoutMs) || timeoutMs <= 0) {
    throw new Error(
      'HASURA_TIMEOUT_MS debe ser un número entero de milisegundos mayor que cero.',
    );
  }

  return { url, adminSecret, timeoutMs };
}
