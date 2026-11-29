import { Module } from '@nestjs/common';
import { HasuraModule } from '../hasura/hasura.module.js';
import { VehiculosController } from './vehiculos.controller.js';
import { VehiculosService } from './vehiculos.service.js';
import { IngresosController } from './ingresos.controller.js';
import { IngresosService } from './ingresos.service.js';
import { GastosController } from './gastos.controller.js';
import { GastosService } from './gastos.service.js';
import { CategoriasController } from './categorias.controller.js';
import { CategoriasService } from './categorias.service.js';
import { DocumentosController } from './documentos.controller.js';
import { DocumentosService } from './documentos.service.js';

@Module({
  imports: [HasuraModule],
  controllers: [VehiculosController, IngresosController, GastosController, CategoriasController, DocumentosController],
  providers: [VehiculosService, IngresosService, GastosService, CategoriasService, DocumentosService],
})
export class VehiculosModule {}
