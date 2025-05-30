import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Engines } from '../models/entities/Engines';
import { EnginesService } from '../service/engines';
import { EnginesController } from '../controller/engines';

@Module({
  imports: [TypeOrmModule.forFeature([Engines])],
  providers: [EnginesService],
  controllers: [EnginesController],
})
export class EnginesModule {}
