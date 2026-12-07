export interface AuthConfig {
  jwtSecret: string;
}

export const AUTH_CONFIG = Symbol('AUTH_CONFIG');

const LONGITUD_MINIMA_SECRETO = 32;

// Igual que hasura.config.ts: en desarrollo, sin JWT_SECRET devuelve null,
// core-service arranca y el ingreso avisa que falta. Publicado (NODE_ENV=production),
// no arranca: la plataforma lo daría por sano aunque nadie pudiera ingresar. Un
// secreto corto también detiene el arranque: sería más fácil de adivinar, y con
// él cualquiera podría firmar tokens.
export function readAuthConfig(env: NodeJS.ProcessEnv): AuthConfig | null {
  const jwtSecret = env.JWT_SECRET?.trim();
  if (!jwtSecret) {
    if (env.NODE_ENV === 'production') {
      throw new Error('Falta JWT_SECRET: en producción core-service no arranca sin ella.');
    }
    return null;
  }
  if (jwtSecret.length < LONGITUD_MINIMA_SECRETO) {
    throw new Error(
      `JWT_SECRET debe tener al menos ${LONGITUD_MINIMA_SECRETO} caracteres. Créalo con: openssl rand -base64 32`,
    );
  }
  return { jwtSecret };
}
