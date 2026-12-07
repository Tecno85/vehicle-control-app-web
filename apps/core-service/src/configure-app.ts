import type { INestApplication } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import type { Express } from 'express';
import { crearValidationPipe } from './common/validacion.js';

// Origen de la web-app en desarrollo. Publicada, el suyo va en WEB_APP_ORIGIN.
export const WEB_APP_ORIGIN = 'http://localhost:5173';

const PUERTO_LOCAL = 3000;

export interface ServidorConfig {
  puerto: number;
  webAppOrigin: string;
  proxiesDeConfianza: number;
}

// Sin estas variables, core-service queda como en desarrollo. Un valor mal
// escrito detiene el arranque, para que se corrija antes de recibir peticiones.
export function readServidorConfig(env: NodeJS.ProcessEnv): ServidorConfig {
  // La plataforma donde se publica asigna el puerto en PORT.
  const puerto = leerEntero(env.PORT, PUERTO_LOCAL);
  if (puerto === null || puerto < 1 || puerto > 65535) {
    throw new Error('PORT debe ser un número entero entre 1 y 65535.');
  }

  const webAppOrigin = env.WEB_APP_ORIGIN?.trim() || WEB_APP_ORIGIN;
  // El navegador envía el origen sin barra ni ruta al final; si no es igual,
  // CORS rechazaría todas las peticiones de la web.
  if (!URL.canParse(webAppOrigin) || new URL(webAppOrigin).origin !== webAppOrigin) {
    throw new Error(
      'WEB_APP_ORIGIN debe ser solo el origen de la web, como https://mi-app.vercel.app, sin barra ni ruta al final.',
    );
  }

  const proxiesDeConfianza = leerEntero(env.PROXIES_DE_CONFIANZA, 0);
  if (proxiesDeConfianza === null || proxiesDeConfianza < 0) {
    throw new Error('PROXIES_DE_CONFIANZA debe ser un número entero de 0 en adelante.');
  }

  return { puerto, webAppOrigin, proxiesDeConfianza };
}

function leerEntero(texto: string | undefined, porDefecto: number): number | null {
  const valor = texto?.trim() ? Number(texto) : porDefecto;
  return Number.isInteger(valor) ? valor : null;
}

// La usan main.ts y las pruebas e2e, para que tengan la misma configuración.
export function configureApp(
  app: INestApplication,
  config: ServidorConfig = readServidorConfig(process.env),
): void {
  app.setGlobalPrefix('api');
  // Publicada, cada petición pasa por los proxies de Vercel y Railway antes de
  // llegar aquí. Sin esto, el límite de intentos de ingreso vería la dirección
  // del proxy y no la de cada persona, y todas compartirían el mismo límite.
  const servidor = app.getHttpAdapter().getInstance() as Express;
  servidor.set('trust proxy', config.proxiesDeConfianza);
  // Con credenciales, el navegador puede enviar la cookie de renovación.
  app.enableCors({ origin: config.webAppOrigin, credentials: true });
  // CORS no impide que otro sitio envíe un POST o un DELETE: solo le impide leer
  // la respuesta. Esta protección los rechaza con 403 cuando el navegador indica
  // que vienen de otro sitio. En desarrollo, la web-app (puerto 5173) y
  // core-service (3000) están en el mismo sitio, localhost, pero no en el mismo
  // origen, así que la web-app va como único origen de confianza. Publicada,
  // Vercel reenvía /api a core-service y el navegador las ve en el mismo origen.
  app.enableCsrfProtection({ trustedOrigins: [config.webAppOrigin] });
  app.use(cookieParser());
  app.useGlobalPipes(crearValidationPipe());
}
