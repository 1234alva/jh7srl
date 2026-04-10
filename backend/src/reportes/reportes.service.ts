import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { Material } from '../materiales/material.entity';
import { Equipo } from '../equipos/equipo.entity';
import { Instalacion } from '../instalaciones/instalacion.entity';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';

@Injectable()
export class ReportesService {
  constructor(
    @InjectRepository(Material) private materialesRepo: Repository<Material>,
    @InjectRepository(Equipo) private equiposRepo: Repository<Equipo>,
    @InjectRepository(Instalacion) private instalacionesRepo: Repository<Instalacion>,
    @InjectRepository(Cuadrilla) private cuadrillasRepo: Repository<Cuadrilla>,
  ) {}

  async materialesPorCuadrilla() {
    const cuadrillas = await this.cuadrillasRepo.find();
    const reportes = [];
    
    for (const cuadrilla of cuadrillas) {
      const total = await this.materialesRepo.count({ where: { cuadrillaId: cuadrilla.id } });
      reportes.push({ cuadrilla: cuadrilla.nombre, total });
    }
    
    return reportes;
  }

  async instalacionesPorMes(mes?: string, anio?: string) {
    const query = this.instalacionesRepo
      .createQueryBuilder('instalacion')
      .select("TO_CHAR(instalacion.created_at, 'YYYY-MM')", 'mes')
      .addSelect('COUNT(*)', 'cantidad')
      .where("DATE_TRUNC('month', instalacion.created_at) >= NOW() - INTERVAL '12 months'")
      .groupBy("TO_CHAR(instalacion.created_at, 'YYYY-MM')")
      .orderBy("TO_CHAR(instalacion.created_at, 'YYYY-MM')", 'DESC');

    return await query.getRawMany();
  }

  async inventarioDisponible() {
    const equipos = await this.equiposRepo.find({ where: { estado: 'DISPONIBLE' } });
    const materiales = await this.materialesRepo.find({ where: { cantidad: MoreThan(0) } });
    
    return [
      ...equipos.map(e => ({ nombre: e.modelo, cantidad: 1, estado: e.estado })),
      ...materiales.map(m => ({ nombre: m.nombre, cantidad: m.cantidad, estado: 'DISPONIBLE' }))
    ];
  }
}