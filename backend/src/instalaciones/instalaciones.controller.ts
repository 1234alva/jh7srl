import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Request,
  UploadedFiles,
  UseInterceptors,
  UseGuards,
  Query,
  ForbiddenException,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { InstalacionesService } from './instalaciones.service';
import { CreateInstalacionDto } from './dto/create-instalacion.dto';
import { UpdateInstalacionDto } from './dto/update-instalacion.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('instalaciones')
@UseGuards(JwtAuthGuard)
export class InstalacionesController {
  constructor(private readonly instalacionesService: InstalacionesService) {}

  @Get()
  findAll(@Query('cuadrillaId') cuadrillaId: string, @Request() req) {
    if (req.user.role === 'TECNICO' && req.user.cuadrillaId) {
      return this.instalacionesService.findByTecnico(req.user.sub);
    }
    return this.instalacionesService.findAll();
  }

  @Post()
  @UseInterceptors(
    FilesInterceptor('fotos', 5, { 
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  create(
    @Body() createInstalacionDto: CreateInstalacionDto,
    @UploadedFiles() fotos: Express.Multer.File[],
    @Request() req,
  ) {
    if (!['ADMIN', 'ALMACEN', 'TECNICO'].includes(req.user.role)) {
      throw new ForbiddenException('No tienes permiso para registrar instalaciones');
    }

    return this.instalacionesService.create(
      createInstalacionDto,
      fotos?.map((f) => f.filename),
      req.user,
    );
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateInstalacionDto: UpdateInstalacionDto,
  ) {
    return this.instalacionesService.update(id, updateInstalacionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.instalacionesService.remove(id);
  }
}
