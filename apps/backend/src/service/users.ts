/**
 * @module UsersService
 * @description
 * Serviço responsável pelo gerenciamento de usuários no sistema.
 * Implementa a lógica de negócio para CRUD de usuários, controle
 * de acesso, autenticação e associações com áreas de requisição.
 * Gerencia perfis e permissões dos usuários.
 */

/**
 * @class UsersService
 * @description
 * Implementa os serviços relacionados a usuários.
 * Funcionalidades:
 * - Criação de novos usuários
 * - Atualização de perfis
 * - Gerenciamento de roles
 * - Validação de credenciais
 * - Associação com áreas
 * - Controle de acesso
 * 
 * @property {Repository<Users>} usersRepository - Repositório de usuários
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from '../models/entities/Users';
import * as bcrypt from 'bcrypt';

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
        // 'projects', // Removido para evitar erro de coluna inexistente
        'requests',
        'requestArea',
      ],
    });
  }

  findOneBy(email: string): Promise<Users | null> {
    return this.usersRepository.findOne({
      where: { email },
      relations: [
        'displacements',
        'emissions',
        'engines',
        'exchanges',
        'powers',
        // 'projects', // Removido para evitar erro de coluna inexistente
        'requests',
        'requestArea',
      ],
    });
  }

  async create(user: Partial<Users>): Promise<Users> {
    if (user.password) {
      const saltOrRounds = 10;
      user.password = await bcrypt.hash(user.password, saltOrRounds);
    }
    return this.usersRepository.save(user);
  }
}
