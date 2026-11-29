import { Transform } from 'class-transformer';
import { IsDateString, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';

const recortado = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

// Mayor valor de una columna integer de PostgreSQL, como el valor y los id.
const ENTERO_MAXIMO = 2_147_483_647;

// Un gasto nuevo (S04). El vehículo sale de la ruta y la cuenta, de la sesión.
export class CrearGastoDto {
  @IsDateString({}, { message: 'Escribe una fecha válida.' })
  fecha!: string;

  @IsInt({ message: 'Escribe el valor en pesos, sin decimales.' })
  @Min(1, { message: 'El valor debe ser mayor que cero.' })
  @Max(ENTERO_MAXIMO, { message: 'El valor es demasiado alto.' })
  valor!: number;

  @IsString({ message: 'Escribe la descripción del gasto.' })
  @IsNotEmpty({ message: 'Escribe la descripción del gasto.' })
  @MaxLength(120, { message: 'La descripción tiene hasta 120 caracteres.' })
  @Transform(recortado)
  descripcion!: string;

  @IsInt({ message: 'Elige una categoría.' })
  @Min(1, { message: 'Elige una categoría.' })
  @Max(ENTERO_MAXIMO, { message: 'Elige una categoría.' })
  categoria_id!: number;
}
