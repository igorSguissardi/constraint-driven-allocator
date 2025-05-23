import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from '../models/entities/Users';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  findAll(): Promise<Users[]> {
    return this.usersRepository.find({
      relations: [
        'displacements',
        'emissions',
        'engines',
        'exchanges',
        'powers',
        'projects',
        'requests',
        'requestArea',
      ],
    });
  }
}
