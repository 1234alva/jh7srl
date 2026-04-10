import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Material } from './material.entity';
import { CreateMaterialDto } from './dto/create-material.dto';

@Injectable()
export class MaterialesService {
  constructor(
    @InjectRepository(Material)
    private readonly materialesRepository: Repository<Material>,
  ) {}

  async findAll(): Promise<Material[]> {
    return this.materialesRepository.find({ relations: ['cuadrilla'] });
  }

  async findByCuadrilla(cuadrillaId: string): Promise<Material[]> {
    return this.materialesRepository.find({
      where: { cuadrillaId },
      relations: ['cuadrilla'],
    });
  }

  async create(createMaterialDto: CreateMaterialDto): Promise<Material> {
    const material = this.materialesRepository.create(createMaterialDto);
    return this.materialesRepository.save(material);
  }

  async update(id: string, updateMaterialDto: CreateMaterialDto): Promise<Material> {
    const existing = await this.findOne(id);
    if (!existing) {
      throw new NotFoundException(`Material con id ${id} no encontrado`);
    }
    await this.materialesRepository.update(id, updateMaterialDto);
    return this.findOne(id);
  }

  async findOne(id: string): Promise<Material> {
    const material = await this.materialesRepository.findOne({
      where: { id },
      relations: ['cuadrilla'],
    });
    if (!material) {
      throw new NotFoundException(`Material con id ${id} no encontrado`);
    }
    return material;
  }

  async remove(id: string): Promise<void> {
    const result = await this.materialesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Material con id ${id} no encontrado`);
    }
  }
}
