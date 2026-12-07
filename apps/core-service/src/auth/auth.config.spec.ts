import { readAuthConfig } from './auth.config.js';

describe('readAuthConfig', () => {
  it('devuelve null si falta JWT_SECRET, para que core-service arranque igual', () => {
    expect(readAuthConfig({})).toBeNull();
    expect(readAuthConfig({ JWT_SECRET: '   ' })).toBeNull();
  });

  it('en producción, detiene el arranque si falta JWT_SECRET', () => {
    for (const JWT_SECRET of [undefined, '   ']) {
      expect(() => readAuthConfig({ NODE_ENV: 'production', JWT_SECRET })).toThrow(
        'Falta JWT_SECRET: en producción core-service no arranca sin ella.',
      );
    }
  });

  it('detiene el arranque si JWT_SECRET tiene menos de 32 caracteres', () => {
    expect(() => readAuthConfig({ JWT_SECRET: 'x'.repeat(31) })).toThrow(
      'JWT_SECRET debe tener al menos 32 caracteres.',
    );
  });

  it('devuelve el secreto sin espacios alrededor', () => {
    const secreto = 'a'.repeat(44);
    expect(readAuthConfig({ JWT_SECRET: ` ${secreto}\n` })).toEqual({
      jwtSecret: secreto,
    });
  });
});
