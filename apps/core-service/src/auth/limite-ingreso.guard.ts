import { HttpStatus, Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { errorApi } from '../common/errores.js';
import { normalizarCorreo } from './sesion.reglas.js';

// Cuenta los intentos de ingreso por correo, en memoria. Si core-service se
// reinicia, la cuenta empieza de cero: basta para una sola instancia.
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

  protected override throwThrottlingException(): Promise<void> {
    throw errorApi(
      HttpStatus.TOO_MANY_REQUESTS,
      'DEMASIADOS_INTENTOS',
      'Hiciste demasiados intentos. Espera un minuto y vuelve a intentarlo.',
    );
  }
}
