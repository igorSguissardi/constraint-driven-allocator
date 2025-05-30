/**
 * @module RequestsController
 * @description
 * Controlador responsável pelo gerenciamento de requisições de testes.
 * Fornece endpoints para CRUD de requisições, incluindo suas associações
 * com projetos, veículos, motores e demais componentes. Gerencia o
 * ciclo de vida completo das requisições de teste no sistema.
 */

/**
 * @class RequestsController
 * @description
 * Implementa as rotas e lógica de controle para requisições.
 * Funcionalidades:
 * - Criação de novas requisições
 * - Listagem por projeto/veículo
 * - Atualização de status
 * - Remoção de requisições
 * - Verificação de restrições
 * - Gerenciamento de prioridades
 * - Alocação de recursos
 * 
 * @property {RequestsService} requestsService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { RequestsService } from '../service/requests';
import { Requests } from '../models/entities/Requests';
import { CreateRequestDto, UpdateRequestDto } from '../dto/request.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { User } from '../decorators/user.decorator';

@ApiTags('Demandas de Teste')
@Controller('api/requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as demandas de teste', description: 'Retorna uma lista de todas as demandas de teste cadastradas' })
  @ApiResponse({ status: 200, description: 'Lista de demandas de teste retornada com sucesso', type: [Requests] })
  async findAll() {
    return this.requestsService.findAll();
  }

  @Get('user')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Listar demandas de teste do usuário logado', description: 'Retorna todas as demandas de teste associadas ao usuário logado com base no token de acesso.' })
  @ApiResponse({ status: 200, description: 'Lista de demandas de teste do usuário retornada com sucesso', type: [Requests] })
  async findByCurrentUser(@User() user: any) {
    return this.requestsService.findByUserId(user.userId);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Listar demandas de teste por usuário', description: 'Retorna todas as demandas de teste associadas a um usuário específico pelo seu ID.' })
  @ApiParam({ name: 'userId', description: 'ID do usuário', type: 'number' })
  @ApiResponse({ status: 200, description: 'Lista de demandas de teste do usuário retornada com sucesso', type: [Requests] })
  async findByUserId(@Param('userId', ParseIntPipe) userId: number) {
    return this.requestsService.findByUserId(userId);
  }

  @Get('project/:projectId')
  @ApiOperation({ summary: 'Listar demandas de teste por projeto', description: 'Retorna todas as demandas de teste associadas a um projeto específico pelo seu ID.' })
  @ApiParam({ name: 'projectId', description: 'ID do projeto', type: 'number' })
  @ApiResponse({ status: 200, description: 'Lista de demandas de teste do projeto retornada com sucesso', type: [Requests] })
  async findByProjectId(@Param('projectId', ParseIntPipe) projectId: number) {
    return this.requestsService.findByProjectId(projectId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar demanda de teste por ID', description: 'Retorna uma demanda de teste pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID da demanda de teste', type: 'number' })
  @ApiResponse({ status: 200, description: 'Demanda de teste encontrada com sucesso', type: Requests })
  @ApiResponse({ status: 404, description: 'Demanda de teste não encontrada' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.requestsService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2, 3)
  @ApiOperation({ summary: 'Criar nova demanda de teste', description: 'Cria uma nova demanda de teste com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Demanda de teste criada com sucesso', type: Requests })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() dto: CreateRequestDto, @User() user: any) {
    const result = await this.requestsService.create(dto, user.userId);
    return this.requestsService.findById(result.id); // Retorna o objeto com todas as relações carregadas
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2, 3)
  @ApiOperation({ summary: 'Atualizar demanda de teste', description: 'Atualiza os dados de uma demanda de teste existente' })
  @ApiParam({ name: 'id', description: 'ID da demanda de teste', type: 'number' })
  @ApiResponse({ status: 200, description: 'Demanda de teste atualizada com sucesso', type: Requests })
  @ApiResponse({ status: 404, description: 'Demanda de teste não encontrada' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRequestDto,
    @User() user: any,
  ) {
    return this.requestsService.update(id, dto, user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2, 3)
  @ApiOperation({ summary: 'Remover demanda de teste', description: 'Remove uma demanda de teste do sistema' })
  @ApiParam({ name: 'id', description: 'ID da demanda de teste', type: 'number' })
  @ApiResponse({ status: 204, description: 'Demanda de teste removida com sucesso' })
  @ApiResponse({ status: 404, description: 'Demanda de teste não encontrada' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.requestsService.delete(id);
    return { message: 'Demanda de teste removida com sucesso' };
  }
}
