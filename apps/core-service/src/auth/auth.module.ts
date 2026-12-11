import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule } from '@nestjs/throttler';
import { HasuraModule } from '../hasura/hasura.module.js';
import { AUTH_CONFIG, readAuthConfig } from './auth.config.js';
import { CuentasActivasService } from './cuentas-activas.service.js';
import { TODOS_LOS_INGRESOS } from './limite-ingreso.guard.js';
import { LIMITE_SESION, TODAS_LAS_SESIONES } from './limite-sesion.guard.js';
import { PerfilController } from './perfil.controller.js';
import { SesionController } from './sesion.controller.js';
import { SesionGuard } from './sesion.guard.js';
import {
  INTENTOS_INGRESO_POR_MINUTO,
  INTENTOS_INGRESO_TOTALES_POR_MINUTO,
  RENOVACIONES_Y_CIERRES_POR_MINUTO,
} from './sesion.reglas.js';
import { SesionService } from './sesion.service.js';
import { TokenAccesoService } from './token-acceso.service.js';

@Module({
  imports: [
    HasuraModule,
    // Sin secreto aquí: TokenAccesoService lo pasa en cada firma, porque puede
    // faltar en el .env.
    JwtModule.register({}),
    // El ingreso usa los dos primeros, con LimiteIngresoGuard: el primero cuenta por correo
    // (getTracker del guard) y el segundo, todos los intentos juntos. Renovar y cerrar la sesión
    // usan el tercero, con LimiteSesionGuard. Cada ruta salta los límites que no son suyos.
    ThrottlerModule.forRoot([
      { name: 'por-correo', ttl: 60_000, limit: INTENTOS_INGRESO_POR_MINUTO },
      {
        name: 'total',
        ttl: 60_000,
        limit: INTENTOS_INGRESO_TOTALES_POR_MINUTO,
        getTracker: () => TODOS_LOS_INGRESOS,
      },
      {
        name: LIMITE_SESION,
        ttl: 60_000,
        limit: RENOVACIONES_Y_CIERRES_POR_MINUTO,
        getTracker: () => TODAS_LAS_SESIONES,
        // Sin esto, la librería cuenta aparte cada ruta: renovar y cerrar tendrían 60 cada una.
        generateKey: (_contexto, contador, nombre) => `${nombre}-${contador}`,
      },
    ]),
  ],
  controllers: [SesionController, PerfilController],
  providers: [
    // Se lee al crear la app, después de que main.ts carga el .env.
    { provide: AUTH_CONFIG, useFactory: () => readAuthConfig(process.env) },
    TokenAccesoService,
    SesionService,
    CuentasActivasService,
    // Exige sesión en toda la API, salvo en las rutas marcadas con @Publico().
    { provide: APP_GUARD, useClass: SesionGuard },
  ],
})
export class AuthModule {}
