import type { INestApplication } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';
import { crearValidationPipe, RevisarCuerpoPipe } from './common/validacion.js';

// Origen de la web-app en desarrollo. Publicada, el suyo va en WEB_APP_ORIGIN.
export const WEB_APP_ORIGIN = 'http://localhost:5173';

const PUERTO_LOCAL = 3000;

export interface ServidorConfig {
  puerto: number;
  webAppOrigin: string;
}

// Sin estas variables, core-service queda como en desarrollo. Un valor mal
// escrito detiene el arranque, para que se corrija antes de recibir peticiones.
export function readServidorConfig(env: NodeJS.ProcessEnv): ServidorConfig {
  // La plataforma donde se publica asigna el puerto en PORT.
  const puerto = leerEntero(env.PORT, PUERTO_LOCAL);
  if (puerto === null || puerto < 1 || puerto > 65535) {
    throw new Error('PORT debe ser un número entero entre 1 y 65535.');
  }

  // Publicado, sin la dirección de la web quedaría la de desarrollo, y la protección
  // de origen rechazaría a la web real cuando el navegador no envía Sec-Fetch-Site.
  // Igual que JWT_SECRET y las variables de Hasura: en producción no arranca sin ella.
  const origenRecibido = env.WEB_APP_ORIGIN?.trim();
  if (!origenRecibido && env.NODE_ENV === 'production') {
    throw new Error('Falta WEB_APP_ORIGIN: en producción core-service no arranca sin ella.');
  }
  const webAppOrigin = origenRecibido || WEB_APP_ORIGIN;
  // El navegador envía el origen sin barra ni ruta al final; si no es igual,
  // CORS rechazaría todas las peticiones de la web.
  if (!URL.canParse(webAppOrigin) || new URL(webAppOrigin).origin !== webAppOrigin) {
    throw new Error(
      'WEB_APP_ORIGIN debe ser solo el origen de la web, como https://mi-app.vercel.app, sin barra ni ruta al final.',
    );
  }
  // CORS y la protección de origen confían en esta dirección: sin cifrar, alguien en la
  // misma red podría hacerse pasar por la web.
  if (env.NODE_ENV === 'production' && new URL(webAppOrigin).protocol !== 'https:') {
    throw new Error(
      'WEB_APP_ORIGIN debe empezar por https://: en producción core-service solo confía en la web si su dirección va cifrada.',
    );
  }

  return { puerto, webAppOrigin };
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
  // Va de primero para que también la lleven los errores y los rechazos por origen.
  app.use(cabecerasDeRespuesta);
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
  // El cuerpo se revisa antes: el ValidationPipe falla con uno de demasiados niveles.
  app.useGlobalPipes(new RevisarCuerpoPipe(), crearValidationPipe());
}

// Las respuestas llevan datos privados y tokens: ni el navegador ni un servidor
// intermedio deben guardarlas. Tampoco hace falta contar con qué está hecha la API.
function cabecerasDeRespuesta(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('Cache-Control', 'no-store');
  res.removeHeader('X-Powered-By');
  next();
}
