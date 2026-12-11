import { HttpStatus, Injectable, type ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { errorApi } from '../common/errores.js';

export const LIMITE_SESION = 'renovar-y-cerrar';
// Renovar y cerrar cuentan juntos, de todas las cuentas: la cookie no sirve para contar, porque
// quien abusa puede inventar una distinta en cada petición.
export const TODAS_LAS_SESIONES = 'todas';

// Cuenta en memoria las renovaciones y los cierres de sesión (auth.module.ts), como
// LimiteIngresoGuard cuenta los intentos de ingreso.
@Injectable()
export class LimiteSesionGuard extends ThrottlerGuard {
  protected override throwThrottlingException(_contexto: ExecutionContext): Promise<void> {
    throw errorApi(
      HttpStatus.TOO_MANY_REQUESTS,
      'DEMASIADOS_INTENTOS',
      'Hay demasiadas solicitudes en este momento. Espera un minuto y vuelve a intentarlo.',
    );
  }
}
