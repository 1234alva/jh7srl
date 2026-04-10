import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipo } from './equipo.entity';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';

@Injectable()
export class EquiposService {
  constructor(
    @InjectRepository(Equipo)
    private equiposRepository: Repository<Equipo>,
  ) {}

  findAll(): Promise<Equipo[]> {
    return this.equiposRepository.find({ relations: ['cuadrilla'] });
  }

  async create(createEquipoDto: CreateEquipoDto): Promise<Equipo> {
    const equipo = this.equiposRepository.create(createEquipoDto);
    return this.equiposRepository.save(equipo);
  }

  async update(id: string, updateEquipoDto: UpdateEquipoDto): Promise<Equipo> {
    const equipo = await this.equiposRepository.findOne({ where: { id } });
    if (!equipo) {
      throw new NotFoundException(`Equipo con id ${id} no encontrado`);
    }
    Object.assign(equipo, updateEquipoDto);
    return this.equiposRepository.save(equipo);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const result = await this.equiposRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Equipo con id ${id} no encontrado`);
    }
    return { deleted: true };
  }
}
