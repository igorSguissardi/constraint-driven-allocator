import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from '../service/users';

@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}


  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @Post()
  async create(@Body() body: { name?: string; email: string; password: string; role?: number; requestArea?: any }) {
    return this.usersService.create({
      ...body,
      createdAt: new Date(),
    });
  }
}