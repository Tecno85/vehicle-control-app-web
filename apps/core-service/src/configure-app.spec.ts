import { readServidorConfig, WEB_APP_ORIGIN } from './configure-app.js';

describe('readServidorConfig', () => {
  it('sin variables queda como en desarrollo', () => {
    expect(readServidorConfig({})).toEqual({
      puerto: 3000,
      webAppOrigin: WEB_APP_ORIGIN,
      proxiesDeConfianza: 0,
    });
  });

  it('usa el puerto, el origen de la web y los proxies que asigna la plataforma', () => {
    expect(
      readServidorConfig({
        PORT: '8080',
        WEB_APP_ORIGIN: ' https://mi-app.vercel.app ',
        PROXIES_DE_CONFIANZA: '2',
      }),
    ).toEqual({ puerto: 8080, webAppOrigin: 'https://mi-app.vercel.app', proxiesDeConfianza: 2 });
  });

  it('detiene el arranque si el origen de la web trae barra, ruta o no es una dirección', () => {
    for (const origen of ['https://mi-app.vercel.app/', 'https://mi-app.vercel.app/vehiculos', 'mi-app.vercel.app']) {
      expect(() => readServidorConfig({ WEB_APP_ORIGIN: origen })).toThrow(
        'WEB_APP_ORIGIN debe ser solo el origen de la web',
      );
    }
  });

  it('detiene el arranque si el puerto o los proxies están mal escritos', () => {
    for (const PORT of ['tres mil', '0', '70000', '80.5']) {
      expect(() => readServidorConfig({ PORT })).toThrow('PORT debe ser un número entero');
    }
    for (const PROXIES_DE_CONFIANZA of ['uno', '-1', '1.5']) {
      expect(() => readServidorConfig({ PROXIES_DE_CONFIANZA })).toThrow(
        'PROXIES_DE_CONFIANZA debe ser un número entero',
      );
    }
  });
});
