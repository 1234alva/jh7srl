import { IsString, IsNotEmpty, IsOptional, IsEnum, IsNumber, IsArray } from 'class-validator';
import { EstadoInstalacion } from '../instalacion.entity';

export class CreateInstalacionDto {
  @IsString()
  @IsNotEmpty()
  direccion: string;

  @IsString()
  @IsNotEmpty()
  cliente: string;

  @IsEnum(EstadoInstalacion)
  @IsOptional()
  estado?: EstadoInstalacion;

  @IsString()
  @IsOptional()
  cuadrillaId?: string;

  @IsString()
  @IsOptional()
  equipoId?: string;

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

