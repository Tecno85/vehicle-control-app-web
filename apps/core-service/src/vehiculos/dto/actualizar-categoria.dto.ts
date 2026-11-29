import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, ValidateIf } from 'class-validator';
import { CrearCategoriaDto } from './crear-categoria.dto.js';

// Cambios de una categoría (S09): renombrarla, o desactivarla y volver a
// activarla (decisión de Ivan del 27/11/2026). Se envía una cosa a la vez; el
// servicio rechaza que lleguen las dos o ninguna. Con skipNullProperties en
// false, un nombre en null se rechaza.
export class ActualizarCategoriaDto extends PartialType(CrearCategoriaDto, {
  skipNullProperties: false,
}) {
  @ValidateIf((_, valor) => valor !== undefined)
  @IsBoolean({ message: 'Indica si la categoría queda activa.' })
  activo?: boolean;
}
