import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Powers } from '../models/entities/Powers';
import { PowersService } from '../service/powers';
import { PowersController } from '../controller/powers';

@Module({
  imports: [TypeOrmModule.forFeature([Powers])],
  providers: [PowersService],
  controllers: [PowersController],
})
export class PowersModule {}
