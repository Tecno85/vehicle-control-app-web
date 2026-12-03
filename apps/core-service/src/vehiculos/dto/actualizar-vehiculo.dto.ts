import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, ValidateIf } from 'class-validator';
import { CrearVehiculoDto } from './crear-vehiculo.dto.js';

// Cambios de un vehículo (S07 y la desactivación de S08): los mismos campos que
// al crear, todos opcionales y con las mismas reglas. Con skipNullProperties
// en false, un null se revisa como cualquier valor: la placa no puede llegar
// en null, pero el conductor y la cuota sí, porque null quiere decir «sin».
export class ActualizarVehiculoDto extends PartialType(CrearVehiculoDto, {
  skipNullProperties: false,
}) {
  // false lo desactiva y true lo vuelve a activar. Katerin lo pidió el 3/12/2026
  // para un carro que pasa varios días en el taller.
  @ValidateIf((_, valor) => valor !== undefined)
  @IsBoolean({ message: 'Indica si el vehículo sigue activo.' })
  activo?: boolean;
}
