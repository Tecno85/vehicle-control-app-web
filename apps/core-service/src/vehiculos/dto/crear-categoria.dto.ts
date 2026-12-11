import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';
import { LargoMaximo, recortado } from '../../common/validacion.js';

// Una categoría nueva (S09): solo el nombre. La cuenta sale de la sesión y
// toda categoría nueva empieza activa.
export class CrearCategoriaDto {
  @IsString({ message: 'Escribe el nombre de la categoría.' })
  @IsNotEmpty({ message: 'Escribe el nombre de la categoría.' })
  @LargoMaximo(40, { message: 'El nombre tiene hasta 40 caracteres.' })
  @Transform(recortado)
  nombre!: string;
}
