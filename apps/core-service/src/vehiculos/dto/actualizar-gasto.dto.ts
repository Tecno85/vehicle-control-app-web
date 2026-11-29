import { PartialType } from '@nestjs/mapped-types';
import { CrearGastoDto } from './crear-gasto.dto.js';

// Cambios de un gasto (S11): los mismos campos que al registrarlo, todos
// opcionales y con las mismas reglas. Con skipNullProperties en false, un
// campo en null se rechaza: ninguno de los cuatro puede quedar vacío.
export class ActualizarGastoDto extends PartialType(CrearGastoDto, {
  skipNullProperties: false,
}) {}
