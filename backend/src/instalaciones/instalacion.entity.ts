import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';
import { Equipo } from '../equipos/equipo.entity';
import { User } from '../users/user.entity';

export enum EstadoInstalacion {
  PENDIENTE = 'PENDIENTE',
  INSTALADA = 'INSTALADA',
  CANCELADA = 'CANCELADA',
}

@Entity('instalaciones')
export class Instalacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  direccion: string;

  @Column()
  cliente: string;

  @Column({
    type: 'enum',
    enum: EstadoInstalacion,
    default: EstadoInstalacion.PENDIENTE,
  })
  estado: EstadoInstalacion;

  
  @Column('text', { array: true, nullable: true })
  fotos: string[];

  @Column({ nullable: true })
  cuadrillaId: string;

  @Column({ nullable: true })
  equipoId: string;

  @Column({ nullable: true })
  tecnicoId: string;

  @Column('decimal', { precision: 10, scale: 6, nullable: true })
  latitud: number;

  @Column('decimal', { precision: 10, scale: 6, nullable: true })
  longitud: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Cuadrilla, { nullable: true })
  @JoinColumn({ name: 'cuadrillaId' })
  cuadrilla: Cuadrilla;

  @ManyToOne(() => Equipo, { nullable: true })
  @JoinColumn({ name: 'equipoId' })
  equipo: Equipo;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'tecnicoId' })
  tecnico: User;
}
