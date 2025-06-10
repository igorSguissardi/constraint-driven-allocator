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

import { Controller, Get, Post, Body, Put, Delete, Param, ParseIntPipe, Patch, NotFoundException } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UsersService } from '../service/users';

@ApiTags('Usuários')
@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os usuários', description: 'Retorna uma lista de todos os usuários cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista de usuários retornada com sucesso' })
  async findAll() {
    console.log('Buscando todos os usuários');
    return this.usersService.findAll();
  }

  @Post()
  @ApiOperation({ 
    summary: 'Criar novo usuário', 
    description: 'Cria um novo usuário com os dados fornecidos' 
  })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos fornecidos' })
  async create(@Body() body: { name?: string; email: string; password: string; role?: number; requestArea?: any }) {
    console.log('Criando usuário com dados:', { ...body, password: '[HIDDEN]' });
    // Não precisamos mais fornecer o createdAt, pois o serviço define um padrão
    return this.usersService.create(body);
  }

  @Put(':id')
  @ApiOperation({ 
    summary: 'Atualizar usuário', 
    description: 'Atualiza os dados de um usuário existente' 
  })
  @ApiParam({ name: 'id', description: 'ID do usuário', type: 'number' })
  @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @ApiResponse({ status: 400, description: 'Dados inválidos fornecidos' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { name?: string; email?: string; password?: string; role?: number; requestArea?: any }
  ) {
    console.log(`Atualizando usuário ${id} com dados:`, { ...body, password: body.password ? '[HIDDEN]' : undefined });
    return this.usersService.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ 
    summary: 'Desativar usuário', 
    description: 'Desativa um usuário do sistema (soft delete)' 
  })
  @ApiParam({ name: 'id', description: 'ID do usuário', type: 'number' })
  @ApiResponse({ status: 200, description: 'Usuário desativado com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    console.log(`Desativando usuário ${id}`);
    const result = await this.usersService.remove(id);
    if (!result) {
      throw new NotFoundException(`Usuário com ID ${id} não encontrado ou já inativo`);
    }
    return result;
  }

  @Get('inactive')
  @ApiOperation({ 
    summary: 'Listar usuários inativos', 
    description: 'Retorna uma lista de todos os usuários desativados' 
  })
  @ApiResponse({ status: 200, description: 'Lista de usuários inativos retornada com sucesso' })
  async findInactive() {
    console.log('Buscando usuários inativos');
    return this.usersService.findInactive();
  }

  @Patch(':id/reactivate')
  @ApiOperation({ 
    summary: 'Reativar usuário', 
    description: 'Reativa um usuário previamente desativado' 
  })
  @ApiParam({ name: 'id', description: 'ID do usuário', type: 'number' })
  @ApiResponse({ status: 200, description: 'Usuário reativado com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async reactivate(@Param('id', ParseIntPipe) id: number) {
    console.log(`Reativando usuário ${id}`);
    const result = await this.usersService.reactivate(id);
    if (!result) {
      throw new NotFoundException(`Usuário com ID ${id} não encontrado ou já ativo`);
    }
    return result;
  }
}