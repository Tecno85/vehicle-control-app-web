import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

const recortado = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

// Una categoría nueva (S09): solo el nombre. La cuenta sale de la sesión y
// toda categoría nueva empieza activa.
export class CrearCategoriaDto {
  @IsString({ message: 'Escribe el nombre de la categoría.' })
  @IsNotEmpty({ message: 'Escribe el nombre de la categoría.' })
  @MaxLength(40, { message: 'El nombre tiene hasta 40 caracteres.' })
  @Transform(recortado)
  nombre!: string;
}
