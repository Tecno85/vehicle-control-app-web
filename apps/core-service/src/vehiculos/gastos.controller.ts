import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch } from '@nestjs/common';
import { CuentaActual } from '../auth/cuenta-actual.decorator.js';
import { errorApi } from '../common/errores.js';
import { leerId } from '../common/ids.js';
import { ActualizarGastoDto } from './dto/actualizar-gasto.dto.js';
import { GastosService, type Gasto, type GastoConVehiculo } from './gastos.service.js';

// Un gasto por su id (S11). Registrar y listar van por su vehículo, en
// VehiculosController. Todas las rutas exigen sesión y solo ven la cuenta propia.
@Controller('gastos')
export class GastosController {
  constructor(private readonly gastos: GastosService) {}

  @Get(':id')
  obtener(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<GastoConVehiculo> {
    return this.gastos.obtener(idDeGasto(idTexto), cuentaId);
  }

  @Patch(':id')
  actualizar(@Param('id') idTexto: string, @Body() dto: ActualizarGastoDto, @CuentaActual() cuentaId: number): Promise<Gasto> {
    return this.gastos.actualizar(idDeGasto(idTexto), dto, cuentaId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  eliminar(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<void> {
    return this.gastos.eliminar(idDeGasto(idTexto), cuentaId);
  }
}

function idDeGasto(texto: string): number {
  const id = leerId(texto);
  if (id === null) throw errorApi(HttpStatus.BAD_REQUEST, 'DATOS_INVALIDOS', 'El número del gasto no es válido.');
  return id;
}
