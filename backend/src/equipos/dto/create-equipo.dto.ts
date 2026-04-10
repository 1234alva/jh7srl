import { IsString, IsNotEmpty, IsOptional, IsEnum, IsUUID } from 'class-validator';

export enum EstadoEquipo {
  DISPONIBLE = 'DISPONIBLE',
  ASIGNADO = 'ASIGNADO',
  EN_MANTENIMIENTO = 'EN_MANTENIMIENTO',
}

export class CreateEquipoDto {
  @IsString()
  @IsNotEmpty()
  modelo: string;

  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  codigo_repuesto?: string;

  @IsString()
  @IsOptional()
  codigo_barra?: string;

  @IsString()
  @IsNotEmpty()
  numero_serie: string;

  @IsEnum(EstadoEquipo)
  @IsOptional()
  estado?: EstadoEquipo;

  @IsUUID()
  @IsOptional()
  cuadrillaId?: string;
}
