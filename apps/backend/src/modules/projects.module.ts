import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Projects } from '../models/entities/Projects';
import { ProjectsEngines } from '../models/entities/ProjectsEngines';
import { ProjectsDisplacements } from '../models/entities/ProjectsDisplacements';
import { ProjectsPowers } from '../models/entities/ProjectsPowers';
import { ProjectsExchanges } from '../models/entities/ProjectsExchanges';
import { ProjectsEmissions } from '../models/entities/ProjectsEmissions';
import { ProjectsController } from '../controller/projects';
import { ProjectsService } from '../service/projects';

@Module({
  imports: [TypeOrmModule.forFeature([
    Projects,
    ProjectsEngines,
    ProjectsDisplacements,
    ProjectsPowers,
    ProjectsExchanges,
    ProjectsEmissions
  ])],
  controllers: [ProjectsController],
  providers: [ProjectsService],
  exports: [ProjectsService],
})
export class ProjectsModule {}
