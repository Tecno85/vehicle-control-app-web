import { PartialType } from '@nestjs/mapped-types';
import { CrearDocumentoDto } from './crear-documento.dto.js';

// Cambios de un documento (S12): los mismos campos que al registrarlo, todos
// opcionales y con las mismas reglas. Con skipNullProperties en false, un
// campo en null se rechaza: ninguno de los tres puede quedar vacío.
export class ActualizarDocumentoDto extends PartialType(CrearDocumentoDto, {
  skipNullProperties: false,
}) {}
