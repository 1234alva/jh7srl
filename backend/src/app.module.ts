import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CuadrillasModule } from './cuadrillas/cuadrillas.module';
import { MaterialesModule } from './materiales/materiales.module';
import { EquiposModule } from './equipos/equipos.module';
import { InstalacionesModule } from './instalaciones/instalaciones.module';
import { ReportesModule } from './reportes/reportes.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, 
      logging: ['error'],
    }),
    MulterModule.register({
      dest: './uploads',
    }),
    AuthModule,
    UsersModule,
    CuadrillasModule,
    MaterialesModule,
    EquiposModule,
    InstalacionesModule,
    ReportesModule,
  ],
})
export class AppModule {}