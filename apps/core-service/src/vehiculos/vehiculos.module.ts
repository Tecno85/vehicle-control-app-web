import { Module } from '@nestjs/common';
import { HasuraModule } from '../hasura/hasura.module.js';
import { VehiculosController } from './vehiculos.controller.js';
import { VehiculosService } from './vehiculos.service.js';
import { IngresosController } from './ingresos.controller.js';
import { IngresosService } from './ingresos.service.js';

@Module({
  imports: [HasuraModule],
  controllers: [VehiculosController, IngresosController],
  providers: [VehiculosService, IngresosService],
})
export class VehiculosModule {}
