import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Material } from '../materiales/material.entity';
import { Equipo } from '../equipos/equipo.entity';
import { Instalacion } from '../instalaciones/instalacion.entity';

@Entity('cuadrillas')
export class Cuadrilla {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @OneToMany(() => User, user => user.cuadrilla)
  users: User[];

  @OneToMany(() => Material, material => material.cuadrilla)
  materiales: Material[];

  @OneToMany(() => Equipo, equipo => equipo.cuadrilla)
  equipos: Equipo[];

  @OneToMany(() => Instalacion, instalacion => instalacion.cuadrilla)
  instalaciones: Instalacion[];
}