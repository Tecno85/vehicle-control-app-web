import {
  HttpStatus,
  ValidationPipe,
  type ArgumentMetadata,
  type HttpException,
  type PipeTransform,
  type ValidationError,
} from '@nestjs/common';
import { ValidateBy, type ValidationOptions } from 'class-validator';
import { errorApi } from './errores.js';

const CAMPO_NO_PERMITIDO = 'Este campo no está permitido.';

// Los cuerpos de la API tienen un solo nivel; el margen deja que un objeto mal puesto
// reciba el mensaje de su campo.
const NIVELES_MAXIMOS = 10;

// Para @Transform de los DTO: un texto llega sin espacios al principio ni al final.
export const recortado = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

// Como @MaxLength, pero cuenta los caracteres como PostgreSQL en varchar(n). @MaxLength no cuenta
// algunos signos que van pegados a un emoji (como el de «❤️»): un texto podía pasar aquí y la base
// lo rechazaba después, con un 503 en lugar del mensaje del campo. Por eso cuenta puntos de código
// (Array.from), no lo que una persona ve como una letra.
export function LargoMaximo(maximo: number, opciones: ValidationOptions): PropertyDecorator {
  return ValidateBy(
    {
      name: 'largoMaximo',
      validator: { validate: (valor) => typeof valor === 'string' && Array.from(valor).length <= maximo },
    },
    opciones,
  );
}

// Rechaza lo que ninguna ruta puede recibir, también en los cuerpos sin DTO, como el del
// ingreso: demasiados niveles, que hacen fallar a quien los recorre, y el carácter
// nulo, que PostgreSQL no guarda en un texto.
export class RevisarCuerpoPipe implements PipeTransform {
  transform(valor: unknown, { type }: ArgumentMetadata): unknown {
    if (type === 'body' && !esAceptable(valor, NIVELES_MAXIMOS)) {
      throw errorApi(
        HttpStatus.BAD_REQUEST,
        'DATOS_INVALIDOS',
        'Los datos enviados no tienen el formato esperado.',
      );
    }
    return valor;
  }
}

function esAceptable(valor: unknown, nivelesRestantes: number): boolean {
  if (typeof valor === 'string') {
    return !valor.includes('\u0000');
  }
  if (typeof valor !== 'object' || valor === null) {
    return true;
  }
  return (
    nivelesRestantes > 0 &&
    Object.values(valor).every((interno) => esAceptable(interno, nivelesRestantes - 1))
  );
}

// Valida los cuerpos que llegan como DTO (una clase con reglas de
// class-validator). Los que se reciben como `unknown`, como el del ingreso, no
// pasan por aquí: su controlador los revisa.
// - whitelist y forbidNonWhitelisted: un campo que el DTO no declara, como
//   usuario_id, responde 400 en lugar de llegar al servicio.
// - transform: el controlador recibe una instancia del DTO, ya limpia.
export function crearValidationPipe(): ValidationPipe {
  return new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: erroresDeValidacion,
  });
}

// Un 400 DATOS_INVALIDOS con un mensaje por campo, para mostrarlo debajo de cada
// uno. Los mensajes salen de las reglas del DTO: nunca repiten el valor enviado.
export function erroresDeValidacion(errores: ValidationError[]): HttpException {
  const campos: Record<string, string> = {};
  juntarCampos(errores, '', campos);
  return errorApi(
    HttpStatus.BAD_REQUEST,
    'DATOS_INVALIDOS',
    'Revisa los datos marcados.',
    campos,
  );
}

function juntarCampos(
  errores: ValidationError[],
  prefijo: string,
  campos: Record<string, string>,
): void {
  for (const error of errores) {
    const campo = `${prefijo}${error.property}`;
    const reglas = error.constraints ?? {};
    if (reglas.whitelistValidation) {
      campos[campo] = CAMPO_NO_PERMITIDO;
    } else {
      // Basta un mensaje por campo: la titular corrige un problema a la vez.
      // class-validator revisa las reglas de abajo hacia arriba, así que el
      // último mensaje es el de la regla escrita más arriba en el DTO. Allí va
      // la más básica: que el campo exista y sea del tipo correcto.
      const mensaje = Object.values(reglas).at(-1);
      if (mensaje) {
        campos[campo] = mensaje;
      }
    }
    juntarCampos(error.children ?? [], `${campo}.`, campos);
  }
}
