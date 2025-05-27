import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestAreas } from '../models/entities/RequestAreas';
import { RequestAreasController } from '../controller/request-areas';
import { RequestAreasService } from '../service/request-areas';

@Module({
  imports: [TypeOrmModule.forFeature([RequestAreas])],
  controllers: [RequestAreasController],
  providers: [RequestAreasService],
  exports: [RequestAreasService],
})
export class RequestAreasModule {}
