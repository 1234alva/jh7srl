import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CuadrillasService } from './cuadrillas.service';

@Controller('cuadrillas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CuadrillasController {
  constructor(private readonly cuadrillasService: CuadrillasService) {}

  @Get()
  @Roles('ADMIN', 'ALMACEN')
  findAll() {
    return this.cuadrillasService.findAll();
  }

  @Post()
  @Roles('ADMIN')
  create(@Body('nombre') nombre: string) {
    return this.cuadrillasService.create(nombre);
  }
}