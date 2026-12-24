import { readServidorConfig, WEB_APP_ORIGIN } from './configure-app.js';

describe('readServidorConfig', () => {
  it('sin variables queda como en desarrollo', () => {
    expect(readServidorConfig({})).toEqual({
      puerto: 3000,
      webAppOrigin: WEB_APP_ORIGIN,
    });
  });

  it('usa el puerto que asigna la plataforma y el origen de la web publicada', () => {
    expect(
      readServidorConfig({ PORT: '8080', WEB_APP_ORIGIN: ' https://mi-app.vercel.app ' }),
    ).toEqual({ puerto: 8080, webAppOrigin: 'https://mi-app.vercel.app' });
  });

  it('detiene el arranque si el origen de la web trae barra, ruta o no es una dirección', () => {
    for (const origen of ['https://mi-app.vercel.app/', 'https://mi-app.vercel.app/vehiculos', 'mi-app.vercel.app']) {
      expect(() => readServidorConfig({ WEB_APP_ORIGIN: origen })).toThrow(
        'WEB_APP_ORIGIN debe ser solo el origen de la web',
      );
    }
  });

  it('en producción no arranca sin el origen de la web', () => {
    for (const WEB_APP_ORIGIN of [undefined, '', '   ']) {
      expect(() => readServidorConfig({ NODE_ENV: 'production', WEB_APP_ORIGIN })).toThrow(
        'Falta WEB_APP_ORIGIN',
      );
    }
    expect(
      readServidorConfig({ NODE_ENV: 'production', WEB_APP_ORIGIN: 'https://mi-app.vercel.app' }),
    ).toEqual({ puerto: 3000, webAppOrigin: 'https://mi-app.vercel.app' });
  });

  it('en producción exige que el origen de la web use https', () => {
    for (const WEB_APP_ORIGIN of ['http://mi-app.vercel.app', 'http://localhost:5173']) {
      expect(() => readServidorConfig({ NODE_ENV: 'production', WEB_APP_ORIGIN })).toThrow(
        'WEB_APP_ORIGIN debe empezar por https://',
      );
    }
    // En desarrollo, la web-app se sirve por http.
    expect(readServidorConfig({ WEB_APP_ORIGIN: 'http://localhost:5173' }).webAppOrigin).toBe(
      'http://localhost:5173',
    );
  });

  it('detiene el arranque si el puerto está mal escrito', () => {
    for (const PORT of ['tres mil', '0', '70000', '80.5']) {
      expect(() => readServidorConfig({ PORT })).toThrow('PORT debe ser un número entero');
    }
  });
});
