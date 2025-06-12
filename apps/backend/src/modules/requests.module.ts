import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Requests } from '../models/entities/Requests';
import { Tests } from '../models/entities/Tests';
import { Projects } from '../models/entities/Projects';
import { Engines } from '../models/entities/Engines';
import { Displacements } from '../models/entities/Displacements';
import { Powers } from '../models/entities/Powers';
import { Exchanges } from '../models/entities/Exchanges';
import { Emissions } from '../models/entities/Emissions';
import { Users } from '../models/entities/Users';
import { Cars } from '../models/entities/Cars';
import { RequestsController } from '../controller/requests';
import { RequestsService } from '../service/requests';

@Module({
  imports: [TypeOrmModule.forFeature([
    Requests, 
    Tests, 
    Projects, 
    Engines, 
    Displacements, 
    Powers, 
    Exchanges, 
    Emissions, 
    Users,
    Cars
  ])],
  controllers: [RequestsController],
  providers: [RequestsService],
  exports: [RequestsService],
})
export class RequestsModule {}
