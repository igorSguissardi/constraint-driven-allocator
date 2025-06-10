import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from '../controller/users';
import { UsersService } from '../service/users';
import { Users } from '../models/entities/Users';
import { RequestAreas } from '../models/entities/RequestAreas';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users, RequestAreas]), // Include RequestAreas entity
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}