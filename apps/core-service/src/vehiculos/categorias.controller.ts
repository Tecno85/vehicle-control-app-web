import { Body, Controller, Get, HttpStatus, Param, Patch, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { CuentaActual } from '../auth/cuenta-actual.decorator.js';
import { errorApi } from '../common/errores.js';
import { leerId } from '../common/ids.js';
import { CategoriasService, type Categoria } from './categorias.service.js';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto.js';
import { CrearCategoriaDto } from './dto/crear-categoria.dto.js';

// Las categorías de gasto de la cuenta con sesión (S09).
@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categorias: CategoriasService) {}

  @Get()
  listar(@CuentaActual() cuentaId: number): Promise<Categoria[]> {
    return this.categorias.listar(cuentaId);
  }

  @Post()
  crear(@Body() dto: CrearCategoriaDto, @CuentaActual() cuentaId: number): Promise<Categoria> {
    return this.categorias.crear(dto, cuentaId);
  }

  // Como en el contrato de S09: desactivar responde 204, sin cuerpo; renombrar
  // y volver a activar responden 200 con la categoría.
  @Patch(':id')
  async actualizar(
    @Param('id') idTexto: string,
    @Body() dto: ActualizarCategoriaDto,
    @CuentaActual() cuentaId: number,
    @Res({ passthrough: true }) respuesta: Response,
  ): Promise<Categoria | undefined> {
    const categoria = await this.categorias.actualizar(idDeCategoria(idTexto), dto, cuentaId);
    if (dto.activo === false) {
      respuesta.status(HttpStatus.NO_CONTENT);
      return undefined;
    }
    return categoria;
  }
}

function idDeCategoria(texto: string): number {
  const id = leerId(texto);
  if (id === null) throw errorApi(HttpStatus.BAD_REQUEST, 'DATOS_INVALIDOS', 'El número de la categoría no es válido.');
  return id;
}
