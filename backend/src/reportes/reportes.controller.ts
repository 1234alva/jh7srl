import { Controller, Get, Query, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ReportesService } from './reportes.service';

@Controller('reportes')
@UseGuards(JwtAuthGuard)
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('materiales-cuadrilla')
  materialesPorCuadrilla() {
    return this.reportesService.materialesPorCuadrilla();
  }

  @Get('instalaciones-mes')
  instalacionesPorMes(@Query('mes') mes?: string, @Query('anio') anio?: string) {
    return this.reportesService.instalacionesPorMes(mes, anio);
  }

  @Get('inventario-disponible')
  inventarioDisponible() {
    return this.reportesService.inventarioDisponible();
  }
}