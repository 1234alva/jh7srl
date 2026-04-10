import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { EquiposService } from './equipos.service';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';

@Controller('equipos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EquiposController {
  constructor(private readonly equiposService: EquiposService) {}

    @Get()
  findAll(@Req() req) {
    console.log('Authorization header:', req.headers.authorization);
    return this.equiposService.findAll();
  }

  @Post()
  @Roles('ADMIN', 'ALMACEN')
  create(@Body() createEquipoDto: CreateEquipoDto) {
    return this.equiposService.create(createEquipoDto);
  }

  @Put(':id')
  @Roles('ADMIN', 'ALMACEN')
  update(@Param('id') id: string, @Body() updateEquipoDto: UpdateEquipoDto) {
    return this.equiposService.update(id, updateEquipoDto);
  }

  @Delete(':id')
  @Roles('ADMIN', 'ALMACEN')
  remove(@Param('id') id: string) {
    return this.equiposService.remove(id);
  }
}
