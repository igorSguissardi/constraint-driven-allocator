import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Displacements } from '../models/entities/Displacements';
import { DisplacementsService } from '../service/displacements';
import { DisplacementsController } from '../controller/displacements';

@Module({
  imports: [TypeOrmModule.forFeature([Displacements])],
  providers: [DisplacementsService],
  controllers: [DisplacementsController],
})
export class DisplacementsModule {}
