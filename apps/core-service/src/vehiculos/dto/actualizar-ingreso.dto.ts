import { PartialType } from '@nestjs/mapped-types';
import { CrearIngresoDto } from './crear-ingreso.dto.js';

// Cambios de un ingreso (S10): los mismos campos que al registrarlo, todos
// opcionales y con las mismas reglas. Con skipNullProperties en false, una
// fecha o un valor en null se rechazan; el motivo y la nota sí aceptan null,
// porque quiere decir «sin motivo» o «sin nota». El tipo y la cuota de
// referencia no se aceptan: no cambian al editar.
export class ActualizarIngresoDto extends PartialType(CrearIngresoDto, {
  skipNullProperties: false,
}) {}
