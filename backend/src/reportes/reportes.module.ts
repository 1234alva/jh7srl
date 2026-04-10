import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesService } from './reportes.service';
import { ReportesController } from './reportes.controller';
import { Material } from '../materiales/material.entity';
import { Equipo } from '../equipos/equipo.entity';
import { Instalacion } from '../instalaciones/instalacion.entity';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Material, Equipo, Instalacion, Cuadrilla])],
  providers: [ReportesService],
  controllers: [ReportesController],
})
export class ReportesModule {}