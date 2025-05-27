import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Emissions } from '../models/entities/Emissions';
import { EmissionsService } from '../service/emissions';
import { EmissionsController } from '../controller/emissions';

@Module({
  imports: [TypeOrmModule.forFeature([Emissions])],
  providers: [EmissionsService],
  controllers: [EmissionsController],
})
export class EmissionsModule {}
