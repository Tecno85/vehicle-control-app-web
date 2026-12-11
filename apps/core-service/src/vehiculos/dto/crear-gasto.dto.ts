import { Transform } from 'class-transformer';
import { IsDateString, IsInt, IsNotEmpty, IsString, Matches, Max, Min } from 'class-validator';
import { ENTERO_MAXIMO } from '../../common/ids.js';
import { LargoMaximo, recortado } from '../../common/validacion.js';

// Un gasto nuevo (S04). El vehículo sale de la ruta y la cuenta, de la sesión.
export class CrearGastoDto {
  // Solo la fecha, sin hora, y que exista en el calendario, como el vencimiento de un documento.
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Escribe una fecha válida.' })
  @IsDateString({ strict: true }, { message: 'Escribe una fecha válida.' })
  fecha!: string;

  @IsInt({ message: 'Escribe el valor en pesos, sin decimales.' })
  @Min(1, { message: 'El valor debe ser mayor que cero.' })
  @Max(ENTERO_MAXIMO, { message: 'El valor es demasiado alto.' })
  valor!: number;

  @IsString({ message: 'Escribe la descripción del gasto.' })
  @IsNotEmpty({ message: 'Escribe la descripción del gasto.' })
  @LargoMaximo(120, { message: 'La descripción tiene hasta 120 caracteres.' })
  @Transform(recortado)
  descripcion!: string;

  @IsInt({ message: 'Elige una categoría.' })
  @Min(1, { message: 'Elige una categoría.' })
  @Max(ENTERO_MAXIMO, { message: 'Elige una categoría.' })
  categoria_id!: number;
}
