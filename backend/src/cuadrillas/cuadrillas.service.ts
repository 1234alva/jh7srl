import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cuadrilla } from './cuadrilla.entity';

@Injectable()
export class CuadrillasService {
  constructor(
    @InjectRepository(Cuadrilla)
    private cuadrillasRepository: Repository<Cuadrilla>,
  ) {}

  findAll(): Promise<Cuadrilla[]> {
    return this.cuadrillasRepository.find();
  }

  async create(nombre: string): Promise<Cuadrilla> {
    const cuadrilla = this.cuadrillasRepository.create({ nombre });
    return this.cuadrillasRepository.save(cuadrilla);
  }
}