import { existsSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp, readServidorConfig } from './configure-app.js';

async function bootstrap() {
  // En desarrollo, la configuración vive en apps/core-service/.env, que no se
  // sube al repositorio; los scripts arrancan core-service desde su carpeta.
  // Publicado, no hay .env: las variables las pone la plataforma.
  if (existsSync('.env')) {
    process.loadEnvFile('.env');
  }

  const config = readServidorConfig(process.env);
  const app = await NestFactory.create(AppModule);
  configureApp(app, config);
  await app.listen(config.puerto);
}
await bootstrap();
