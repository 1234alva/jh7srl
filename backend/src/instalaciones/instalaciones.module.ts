import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstalacionesService } from './instalaciones.service';
import { InstalacionesController } from './instalaciones.controller';
import { Instalacion } from './instalacion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Instalacion])],
  providers: [InstalacionesService],
  controllers: [InstalacionesController],
})
export class InstalacionesModule {}