import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch } from '@nestjs/common';
import { CuentaActual } from '../auth/cuenta-actual.decorator.js';
import { errorApi } from '../common/errores.js';
import { leerId } from '../common/ids.js';
import { ActualizarDocumentoDto } from './dto/actualizar-documento.dto.js';
import { DocumentosService, type Documento, type DocumentoConVehiculo } from './documentos.service.js';

// Un documento por su id (S12). Registrar y listar van por su vehículo, en
// VehiculosController. Todas las rutas exigen sesión y solo ven la cuenta propia.
@Controller('documentos')
export class DocumentosController {
  constructor(private readonly documentos: DocumentosService) {}

  @Get(':id')
  obtener(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<DocumentoConVehiculo> {
    return this.documentos.obtener(idDeDocumento(idTexto), cuentaId);
  }

  @Patch(':id')
  actualizar(@Param('id') idTexto: string, @Body() dto: ActualizarDocumentoDto, @CuentaActual() cuentaId: number): Promise<Documento> {
    return this.documentos.actualizar(idDeDocumento(idTexto), dto, cuentaId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  eliminar(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<void> {
    return this.documentos.eliminar(idDeDocumento(idTexto), cuentaId);
  }
}

function idDeDocumento(texto: string): number {
  const id = leerId(texto);
  if (id === null) throw errorApi(HttpStatus.BAD_REQUEST, 'DATOS_INVALIDOS', 'El número del documento no es válido.');
  return id;
}
