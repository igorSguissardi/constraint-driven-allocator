import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cars } from '../models/entities/Cars';
import { TestsCar } from '../models/entities/TestsCar';
import { Tests } from '../models/entities/Tests';
import { Displacements } from '../models/entities/Displacements';
import { Emissions } from '../models/entities/Emissions';
import { Engines } from '../models/entities/Engines';
import { Exchanges } from '../models/entities/Exchanges';
import { Powers } from '../models/entities/Powers';
import { Projects } from '../models/entities/Projects';
import { CarsService } from '../service/cars';
import { CarsController } from '../controller/cars';
import { Requests } from '../models/entities/Requests';

@Module({
  imports: [TypeOrmModule.forFeature([
    Cars, 
    TestsCar, 
    Tests,
    Displacements, 
    Emissions, 
    Engines, 
    Exchanges, 
    Powers, 
    Projects,
    Requests
  ])],
  providers: [CarsService],
  controllers: [CarsController],
  exports: [CarsService],
})
export class CarsModule {}
