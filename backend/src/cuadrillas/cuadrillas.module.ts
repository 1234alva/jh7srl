import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuadrillasService } from './cuadrillas.service';
import { CuadrillasController } from './cuadrillas.controller';
import { Cuadrilla } from './cuadrilla.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cuadrilla])],
  providers: [CuadrillasService],
  controllers: [CuadrillasController],
})
export class CuadrillasModule {}