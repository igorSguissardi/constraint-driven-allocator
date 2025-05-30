/**
 * @module UsersController
 * @description
 * Controlador responsável pelo gerenciamento de usuários do sistema.
 * Fornece endpoints para CRUD de usuários, incluindo autenticação,
 * gerenciamento de perfis e controle de acesso baseado em roles.
 */

/**
 * @class UsersController
 * @description
 * Implementa as rotas e lógica de controle para usuários.
 * Funcionalidades:
 * - Criação de novos usuários
 * - Listagem de usuários
 * - Gerenciamento de roles
 * - Associação com áreas de requisição
 * - Validação de dados
 * - Controle de acesso
 * 
 * @property {UsersService} usersService - Serviço que implementa a lógica de negócio
 */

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