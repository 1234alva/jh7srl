import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';

@Entity('equipos')
export class Equipo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  modelo: string;

  @Column({ nullable: true })
  nombre: string;

  @Column({ nullable: true })
  codigo_repuesto: string;

  @Column({ nullable: true })
  codigo_barra: string;

  @Column({ unique: true })
  numero_serie: string;

  @Column()
  estado: string;

  @Column({ nullable: true })
  cuadrillaId: string;

  @ManyToOne(() => Cuadrilla, { nullable: true })
  @JoinColumn({ name: 'cuadrillaId' })
  cuadrilla: Cuadrilla;
}