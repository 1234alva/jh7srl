import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';

export enum UserRole {
  ADMIN = 'ADMIN',
  ALMACEN = 'ALMACEN',
  TECNICO = 'TECNICO',
  CALIDAD = 'CALIDAD',
}

@Entity('users')
@Index(['email'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ select: false }) 
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.TECNICO,
  })
  role: UserRole;

  @Column({ nullable: true })
  cuadrillaId: string;

  @CreateDateColumn()
  created_at: Date;

  // Relations
  @ManyToOne(() => Cuadrilla, { nullable: true, eager: true })
  @JoinColumn({ name: 'cuadrillaId' })
  cuadrilla?: Cuadrilla;
}