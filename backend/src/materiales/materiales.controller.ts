import {
  Controller, Get, Post, Body, Put, Param, Delete,
  UseGuards, Request, Query, UsePipes, ValidationPipe
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { MaterialesService } from './materiales.service';
import { CreateMaterialDto } from './dto/create-material.dto';

@Controller('materiales')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaterialesController {
  constructor(private readonly materialesService: MaterialesService) {}

  @Get()
  findAll(@Query('cuadrillaId') cuadrillaId: string, @Request() req) {
    if (req.user.role === 'TECNICO' && req.user.cuadrillaId) {
      return this.materialesService.findByCuadrilla(req.user.cuadrillaId);
    }
    return this.materialesService.findAll();
  }

  @Post()
  @Roles('ADMIN', 'ALMACEN')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  create(@Body() createMaterialDto: CreateMaterialDto) {
    return this.materialesService.create(createMaterialDto);
  }

  @Put(':id')
  @Roles('ADMIN', 'ALMACEN')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  update(@Param('id') id: string, @Body() updateMaterialDto: CreateMaterialDto) {
    return this.materialesService.update(id, updateMaterialDto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.materialesService.remove(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.materialesService.findOne(id);
  }
}
