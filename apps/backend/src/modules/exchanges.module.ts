import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exchanges } from '../models/entities/Exchanges';
import { ExchangesService } from '../service/exchanges';
import { ExchangesController } from '../controller/exchanges';

@Module({
  imports: [TypeOrmModule.forFeature([Exchanges])],
  providers: [ExchangesService],
  controllers: [ExchangesController],
})
export class ExchangesModule {}
