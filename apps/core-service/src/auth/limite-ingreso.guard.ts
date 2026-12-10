import { HttpStatus, Injectable, type ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard, type ThrottlerLimitDetail } from '@nestjs/throttler';
import { errorApi } from '../common/errores.js';
import { normalizarCorreo } from './sesion.reglas.js';

// El límite total cuenta todos los intentos con este mismo nombre, sea cual sea el correo.
export const TODOS_LOS_INGRESOS = 'todos';

// Cuenta los intentos de ingreso en memoria, con dos límites (auth.module.ts): uno por
// correo y uno para todos juntos. Si core-service se reinicia, la cuenta empieza de cero:
// basta para una sola instancia.
@Injectable()
export class LimiteIngresoGuard extends ThrottlerGuard {
  // Publicada, la dirección de quien llama no sirve para contar: Railway
  // reemplaza X-Forwarded-For y X-Real-IP, y detrás del reenvío de Vercel
  // llegaría la dirección de Vercel. El correo no depende de los proxies y
  // protege lo que importa: que nadie pruebe contraseñas contra una cuenta. Si
  // alguien lo intenta, la titular también espera un minuto para ingresar.
  protected override getTracker(solicitud: Record<string, unknown>): Promise<string> {
    const cuerpo = solicitud.body;
    const correo =
      typeof cuerpo === 'object' && cuerpo !== null
        ? (cuerpo as Record<string, unknown>).correo
        : undefined;
    return Promise.resolve(normalizarCorreo(correo));
  }

  protected override throwThrottlingException(
    _contexto: ExecutionContext,
    detalle: ThrottlerLimitDetail,
  ): Promise<void> {
    // Con el límite total, la titular no hizo los intentos: el mensaje no se los atribuye.
    const mensaje =
      detalle.tracker === TODOS_LOS_INGRESOS
        ? 'Hay demasiados intentos de ingreso en este momento. Espera un minuto y vuelve a intentarlo.'
        : 'Hiciste demasiados intentos. Espera un minuto y vuelve a intentarlo.';
    throw errorApi(HttpStatus.TOO_MANY_REQUESTS, 'DEMASIADOS_INTENTOS', mensaje);
  }
}
