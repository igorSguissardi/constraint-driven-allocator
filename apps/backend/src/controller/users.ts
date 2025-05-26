import { Controller, Get } from '@nestjs/common';
import { UsersService } from '../service/users';

@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}


  @Get()
  async findAll() {
    return this.usersService.findAll();
  }
}