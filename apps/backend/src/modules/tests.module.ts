import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tests } from '../models/entities/Tests';
import { TestsController } from '../controller/tests';
import { TestsService } from '../service/tests';

@Module({
  imports: [TypeOrmModule.forFeature([Tests])],
  controllers: [TestsController],
  providers: [TestsService],
  exports: [TestsService],
})
export class TestsModule {}
