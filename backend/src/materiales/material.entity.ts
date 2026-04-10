import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';

@Entity('materiales')
export class Material {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column()
  cantidad: number;

  @Column({
    type: 'enum',
    enum: ['MATERIAL', 'ROUTER', 'IPTV'],
    default: 'MATERIAL'
  })
  tipo: string;

  @Column({ nullable: true })
  cuadrillaId: string;

  @ManyToOne(() => Cuadrilla, { nullable: true })
  @JoinColumn({ name: 'cuadrillaId' })
  cuadrilla: Cuadrilla;
}
