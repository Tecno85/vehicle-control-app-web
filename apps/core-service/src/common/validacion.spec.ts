import { HttpException, type ValidationError } from '@nestjs/common';
import { IsString } from 'class-validator';
import { crearValidationPipe, erroresDeValidacion, LargoMaximo, RevisarCuerpoPipe } from './validacion.js';

class PlacaDePrueba {
  @IsString({ message: 'Escribe la placa.' })
  @LargoMaximo(10, { message: 'La placa tiene hasta 10 caracteres.' })
  placa!: string;
}

const pipe = crearValidationPipe();
const comoCuerpo = (metatype: new () => unknown) =>
  ({ type: 'body', metatype }) as const;

async function rechazo(valor: unknown) {
  const error: unknown = await Promise.resolve()
    .then(() => pipe.transform(valor, comoCuerpo(PlacaDePrueba)))
    .catch((e: unknown) => e);
  expect(error).toBeInstanceOf(HttpException);
  return {
    estado: (error as HttpException).getStatus(),
    cuerpo: (error as HttpException).getResponse(),
  };
}

describe('validación de los DTO', () => {
  it('entrega una instancia del DTO cuando los datos cumplen las reglas', async () => {
    const dto: unknown = await pipe.transform({ placa: 'ABC123' }, comoCuerpo(PlacaDePrueba));

    expect(dto).toBeInstanceOf(PlacaDePrueba);
    expect(dto).toEqual({ placa: 'ABC123' });
  });

  it('responde 400 DATOS_INVALIDOS con un mensaje por campo', async () => {
    await expect(rechazo({})).resolves.toEqual({
      estado: 400,
      cuerpo: {
        codigo: 'DATOS_INVALIDOS',
        mensaje: 'Revisa los datos marcados.',
        campos: { placa: 'Escribe la placa.' },
      },
    });
  });

  it('rechaza un campo que el DTO no declara, como usuario_id', async () => {
    const { cuerpo } = await rechazo({ placa: 'ABC123', usuario_id: 2 });

    expect(cuerpo).toMatchObject({ campos: { usuario_id: 'Este campo no está permitido.' } });
  });

  it('no repite en la respuesta el valor enviado', async () => {
    const valor = 'valor-que-no-debe-volver';

    const { cuerpo } = await rechazo({ placa: valor });

    expect(cuerpo).toMatchObject({ campos: { placa: 'La placa tiene hasta 10 caracteres.' } });
    expect(JSON.stringify(cuerpo)).not.toContain(valor);
  });

  it('cuenta los caracteres como PostgreSQL, también los signos pegados a un emoji', async () => {
    // «❤️» son dos caracteres para PostgreSQL (el corazón y un signo invisible); @MaxLength contaba uno.
    expect((await rechazo({ placa: '❤️'.repeat(6) })).cuerpo).toMatchObject({
      campos: { placa: 'La placa tiene hasta 10 caracteres.' },
    });
    await expect(pipe.transform({ placa: '❤️'.repeat(5) }, comoCuerpo(PlacaDePrueba))).resolves.toBeInstanceOf(
      PlacaDePrueba,
    );
  });

  it('nombra los campos internos con su ruta, separada por puntos', () => {
    const errores: ValidationError[] = [
      {
        property: 'documento',
        children: [
          { property: 'vence_en', constraints: { isDateString: 'Escribe una fecha válida.' }, children: [] },
        ],
      },
    ];

    expect(erroresDeValidacion(errores).getResponse()).toMatchObject({
      campos: { 'documento.vence_en': 'Escribe una fecha válida.' },
    });
  });

  it('deja pasar sin cambios un cuerpo sin DTO, como el del ingreso', async () => {
    const cuerpo = { correo: 'titular@ejemplo.test', otro: 1 };

    await expect(pipe.transform(cuerpo, comoCuerpo(Object))).resolves.toBe(cuerpo);
  });
});

describe('revisión del cuerpo antes de validar', () => {
  const revisar = new RevisarCuerpoPipe();
  const anidado = (niveles: number): unknown => JSON.parse('['.repeat(niveles) + ']'.repeat(niveles));
  const revisarCuerpo = (valor: unknown) => () => revisar.transform(valor, { type: 'body' });

  it('deja pasar igual un cuerpo normal, también vacío', () => {
    const cuerpo = { placa: 'ABC123', cuota_diaria: 70000, activo: true, nota: null };

    expect(revisarCuerpo(cuerpo)()).toBe(cuerpo);
    expect(revisarCuerpo(undefined)()).toBeUndefined();
    expect(revisarCuerpo(anidado(10))).not.toThrow();
  });

  it('rechaza con 400 un cuerpo con demasiados niveles', () => {
    for (const niveles of [11, 40_000]) {
      expect(revisarCuerpo(anidado(niveles))).toThrow(HttpException);
    }
  });

  it('rechaza el carácter nulo en cualquier texto del cuerpo', () => {
    for (const cuerpo of [{ nombre: 'a\u0000b' }, { lista: ['\u0000'] }, 'a\u0000']) {
      expect(revisarCuerpo(cuerpo)).toThrow(HttpException);
    }
  });
});
