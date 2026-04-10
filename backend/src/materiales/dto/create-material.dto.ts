import { IsString, IsNumber, IsOptional, IsNotEmpty, IsEnum } from 'class-validator';

export enum TipoMaterial {
  MATERIAL = 'MATERIAL',
  ROUTER = 'ROUTER',
  IPTV = 'IPTV',
}

export class CreateMaterialDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsNumber()
  cantidad: number;

  @IsEnum(TipoMaterial, { message: 'El tipo debe ser MATERIAL, ROUTER o IPTV' })
  tipo: TipoMaterial;

  @IsString()
  @IsOptional()
  cuadrillaId?: string;
}
