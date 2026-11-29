import { Transform } from 'class-transformer';
import { IsDateString, IsIn, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';

const recortado = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export const TIPOS_DOCUMENTO = ['SOAT', 'TECNOMECANICA'] as const;
export type TipoDocumento = (typeof TIPOS_DOCUMENTO)[number];

// Un documento nuevo (S05), sin archivo en la primera versión. El vehículo sale
// de la ruta y la cuenta, de la sesión. Un vencimiento ya pasado se acepta, para
// poder anotar un documento que ya venció.
export class CrearDocumentoDto {
  @IsIn(TIPOS_DOCUMENTO, { message: 'Elige SOAT o tecnomecánica.' })
  tipo!: TipoDocumento;

  @IsString({ message: 'Escribe el nombre del documento.' })
  @IsNotEmpty({ message: 'Escribe el nombre del documento.' })
  @MaxLength(80, { message: 'El nombre tiene hasta 80 caracteres.' })
  @Transform(recortado)
  nombre!: string;

  // Solo la fecha, sin hora: el estado cuenta días completos.
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Escribe una fecha válida.' })
  @IsDateString({ strict: true }, { message: 'Escribe una fecha válida.' })
  vencimiento!: string;
}
