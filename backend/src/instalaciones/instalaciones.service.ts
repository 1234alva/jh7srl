import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Instalacion } from './instalacion.entity';
import { CreateInstalacionDto } from './dto/create-instalacion.dto';
import { UpdateInstalacionDto } from './dto/update-instalacion.dto';

@Injectable()
export class InstalacionesService {
  constructor(
    @InjectRepository(Instalacion)
    private instalacionesRepository: Repository<Instalacion>,
  ) {}

  findAll(): Promise<Instalacion[]> {
    return this.instalacionesRepository.find({
      relations: ['cuadrilla', 'equipo', 'tecnico'],
      order: { created_at: 'DESC' },
    });
  }

  async findByTecnico(tecnicoId: string): Promise<Instalacion[]> {
    return this.instalacionesRepository.find({
      where: { tecnicoId },
      relations: ['cuadrilla', 'equipo', 'tecnico'],
      order: { created_at: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Instalacion> {
    const instalacion = await this.instalacionesRepository.findOne({
      where: { id },
      relations: ['cuadrilla', 'equipo', 'tecnico'],
    });
    if (!instalacion) {
      throw new NotFoundException(`Instalación con ID ${id} no encontrada`);
    }
    return instalacion;
  }

  async create(
    data: CreateInstalacionDto,
    fotoFilenames?: string[],
    user?: any,
  ): Promise<Instalacion> {
    if (Array.isArray(data)) {
      throw new BadRequestException('El body debe ser un objeto JSON, no un array');
    }

    const instalacion = this.instalacionesRepository.create({
      ...data,
      
      fotos: fotoFilenames ? fotoFilenames.map((f) => `/uploads/${f}`) : [],
      tecnicoId: user?.sub,
    });

    return await this.instalacionesRepository.save(instalacion);
  }

  async update(id: string, updateDto: UpdateInstalacionDto): Promise<Instalacion> {
    const instalacion = await this.findOne(id);

    if (updateDto.direccion) instalacion.direccion = updateDto.direccion;
    if (updateDto.cliente) instalacion.cliente = updateDto.cliente;
    if (updateDto.estado) instalacion.estado = updateDto.estado;
    if (updateDto.cuadrillaId !== undefined) instalacion.cuadrillaId = updateDto.cuadrillaId || null;
    if (updateDto.equipoId !== undefined) instalacion.equipoId = updateDto.equipoId || null;
    if (updateDto.tecnicoId !== undefined) instalacion.tecnicoId = updateDto.tecnicoId || null;

    if (updateDto.latitud !== undefined) instalacion.latitud = updateDto.latitud;
    if (updateDto.longitud !== undefined) instalacion.longitud = updateDto.longitud;

    if (updateDto.fotos && updateDto.fotos.length > 0) {
      instalacion.fotos = updateDto.fotos;
    }

    return await this.instalacionesRepository.save(instalacion);
  }

  async remove(id: string): Promise<void> {
    const instalacion = await this.findOne(id);
    await this.instalacionesRepository.remove(instalacion);
  }
}
