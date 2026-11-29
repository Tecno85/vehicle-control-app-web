import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CuentaActual } from '../auth/cuenta-actual.decorator.js';
import { errorApi } from '../common/errores.js';
import { leerMes, mesActual } from '../common/fechas.js';
import { leerId } from '../common/ids.js';
import { ActualizarVehiculoDto } from './dto/actualizar-vehiculo.dto.js';
import { CrearVehiculoDto } from './dto/crear-vehiculo.dto.js';
import { CrearDocumentoDto } from './dto/crear-documento.dto.js';
import { CrearGastoDto } from './dto/crear-gasto.dto.js';
import { CrearIngresoDto } from './dto/crear-ingreso.dto.js';
import { DocumentosService, type Documento } from './documentos.service.js';
import { GastosService, type Gasto } from './gastos.service.js';
import { IngresosService, type Ingreso } from './ingresos.service.js';
import {
  VehiculosService,
  type DetalleDelVehiculo,
  type Flota,
  type Vehiculo,
} from './vehiculos.service.js';

// Recibe la ruta, el body ya validado por su DTO y la cuenta de la sesión, y se
// los pasa al servicio, que aplica las reglas. Todas las rutas exigen sesión.
@Controller('vehiculos')
export class VehiculosController {
  constructor(
    private readonly vehiculos: VehiculosService,
    private readonly ingresos: IngresosService,
    private readonly gastos: GastosService,
    private readonly documentos: DocumentosService,
  ) {}

  @Get(':id/ingresos')
  listarIngresos(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<Ingreso[]> {
    return this.ingresos.listar(idDeVehiculo(idTexto), cuentaId);
  }

  @Post(':id/ingresos')
  crearIngreso(@Param('id') idTexto: string, @Body() dto: CrearIngresoDto, @CuentaActual() cuentaId: number): Promise<Ingreso> {
    return this.ingresos.crear(idDeVehiculo(idTexto), dto, cuentaId);
  }

  @Get(':id/gastos')
  listarGastos(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<Gasto[]> {
    return this.gastos.listar(idDeVehiculo(idTexto), cuentaId);
  }

  @Post(':id/gastos')
  crearGasto(@Param('id') idTexto: string, @Body() dto: CrearGastoDto, @CuentaActual() cuentaId: number): Promise<Gasto> {
    return this.gastos.crear(idDeVehiculo(idTexto), dto, cuentaId);
  }

  @Get(':id/documentos')
  listarDocumentos(@Param('id') idTexto: string, @CuentaActual() cuentaId: number): Promise<Documento[]> {
    return this.documentos.listar(idDeVehiculo(idTexto), cuentaId);
  }

  @Post(':id/documentos')
  crearDocumento(@Param('id') idTexto: string, @Body() dto: CrearDocumentoDto, @CuentaActual() cuentaId: number): Promise<Documento> {
    return this.documentos.crear(idDeVehiculo(idTexto), dto, cuentaId);
  }

  @Get()
  listar(@CuentaActual() cuentaId: number): Promise<Flota> {
    return this.vehiculos.listar(cuentaId);
  }

  // Sin ?mes=, los totales son los del mes actual en Bogotá.
  @Get(':id')
  obtener(
    @Param('id') idTexto: string,
    @Query('mes') mesTexto: unknown,
    @CuentaActual() cuentaId: number,
  ): Promise<DetalleDelVehiculo> {
    const id = idDeVehiculo(idTexto);
    const rango = leerMes(mesTexto ?? mesActual());
    if (rango === null) {
      const mensaje = 'Escribe el mes como AAAA-MM.';
      throw errorApi(HttpStatus.BAD_REQUEST, 'DATOS_INVALIDOS', mensaje, { mes: mensaje });
    }
    return this.vehiculos.detalle(id, cuentaId, rango);
  }

  @Post()
  crear(
    @Body() dto: CrearVehiculoDto,
    @CuentaActual() cuentaId: number,
  ): Promise<Vehiculo> {
    return this.vehiculos.crear(dto, cuentaId);
  }

  @Patch(':id')
  actualizar(
    @Param('id') idTexto: string,
    @Body() dto: ActualizarVehiculoDto,
    @CuentaActual() cuentaId: number,
  ): Promise<Vehiculo> {
    return this.vehiculos.actualizar(idDeVehiculo(idTexto), dto, cuentaId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  eliminar(
    @Param('id') idTexto: string,
    @CuentaActual() cuentaId: number,
  ): Promise<void> {
    return this.vehiculos.eliminar(idDeVehiculo(idTexto), cuentaId);
  }
}

function idDeVehiculo(texto: string): number {
  const id = leerId(texto);
  if (id === null) {
    throw errorApi(
      HttpStatus.BAD_REQUEST,
      'DATOS_INVALIDOS',
      'El número del vehículo no es válido.',
    );
  }
  return id;
}
