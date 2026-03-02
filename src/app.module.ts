import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AlumnosModule } from './alumnos/alumnos.module';
import { DocentesModule } from './docentes/docentes.module';
import { MateriasModule } from './materias/materias.module';

@Module({
  imports: [AlumnosModule, DocentesModule, MateriasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
