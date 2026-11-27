import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch } from '@nestjs/common';
import { CuentaActual } from '../auth/cuenta-actual.decorator.js';
import { errorApi } from '../common/errores.js';
import { leerId } from '../common/ids.js';
import { ActualizarIngresoDto } from './dto/actualizar-ingreso.dto.js';
import { IngresosService, type Ingreso, type IngresoConVehiculo } from './ingresos.service.js';

// Un ingreso por su id (S10). Registrar y listar van por su vehículo, en
// VehiculosController. Todas las rutas exigen sesión y solo ven la cuenta propia.
@Controller('ingresos')
export class IngresosController {
  constructor(private readonly ingresos: IngresosService) {}

  @Get(':id')
  obtener(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<IngresoConVehiculo> {
    return this.ingresos.obtener(idDeIngreso(idTexto), cuentaId);
  }

  @Patch(':id')
  actualizar(@Param('id') idTexto: string, @Body() dto: ActualizarIngresoDto, @CuentaActual() cuentaId: number): Promise<Ingreso> {
    return this.ingresos.actualizar(idDeIngreso(idTexto), dto, cuentaId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  eliminar(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<void> {
    return this.ingresos.eliminar(idDeIngreso(idTexto), cuentaId);
  }
}

function idDeIngreso(texto: string): number {
  const id = leerId(texto);
  if (id === null) throw errorApi(HttpStatus.BAD_REQUEST, 'DATOS_INVALIDOS', 'El número del ingreso no es válido.');
  return id;
}
