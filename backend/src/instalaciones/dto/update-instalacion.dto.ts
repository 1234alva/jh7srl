import { IsOptional, IsString, IsEnum, IsNumber, IsArray } from 'class-validator';
import { EstadoInstalacion } from '../instalacion.entity';

export class UpdateInstalacionDto {
  @IsOptional()
  @IsString()
  direccion?: string;

  @IsOptional()
  @IsString()
  cliente?: string;

  @IsOptional()
  @IsEnum(EstadoInstalacion)
  estado?: EstadoInstalacion;

  @IsOptional()
  @IsString()
  cuadrillaId?: string;

  @IsOptional()
  @IsString()
  equipoId?: string;

  @IsOptional()
  @IsString()
  tecnicoId?: string;

  @IsOptional()
  @IsNumber()
  latitud?: number;

  @IsOptional()
  @IsNumber()
  longitud?: number;

  
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  fotos?: string[];
}
