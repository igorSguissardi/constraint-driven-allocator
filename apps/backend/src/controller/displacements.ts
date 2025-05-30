/**
 * @module DisplacementsController
 * @description
 * Controlador responsável pelo gerenciamento das cilindradas dos motores.
 * Fornece endpoints para CRUD de cilindradas e suas associações
 * com projetos e requisições de teste.
 */

/**
 * @class DisplacementsController
 * @description
 * Implementa as rotas e lógica de controle para cilindradas.
 * Funcionalidades:
 * - Criação de novas cilindradas
 * - Listagem de cilindradas disponíveis
 * - Atualização de dados de cilindrada
 * - Remoção de cilindradas
 * - Associação com projetos
 * - Validação de compatibilidade
 * 
 * @property {DisplacementsService} displacementsService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { DisplacementsService } from '../service/displacements';
import { Displacements } from '../models/entities/Displacements';
import { CreateDisplacementDto, UpdateDisplacementDto } from '../dto/displacement.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { User } from '../decorators/user.decorator';

@ApiTags('Cilindradas')
@Controller('api/displacements')
export class DisplacementsController {
  constructor(private readonly displacementsService: DisplacementsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as cilindradas', description: 'Retorna uma lista de todas as cilindradas cadastradas' })
  @ApiResponse({ status: 200, description: 'Lista de cilindradas retornada com sucesso', type: [Displacements] })
  async findAll() {
    return this.displacementsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar cilindrada por ID', description: 'Retorna uma cilindrada pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID da cilindrada', type: 'number' })
  @ApiResponse({ status: 200, description: 'Cilindrada encontrada com sucesso', type: Displacements })
  @ApiResponse({ status: 404, description: 'Cilindrada não encontrada' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.displacementsService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Criar nova cilindrada', description: 'Cria uma nova cilindrada com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Cilindrada criada com sucesso', type: Displacements })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() displacementDto: CreateDisplacementDto, @User() user: any) {
    return this.displacementsService.create(displacementDto, user.userId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Atualizar cilindrada', description: 'Atualiza os dados de uma cilindrada existente' })
  @ApiParam({ name: 'id', description: 'ID da cilindrada', type: 'number' })
  @ApiResponse({ status: 200, description: 'Cilindrada atualizada com sucesso', type: Displacements })
  @ApiResponse({ status: 404, description: 'Cilindrada não encontrada' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() displacementDto: UpdateDisplacementDto,
    @User() user: any,
  ) {
    return this.displacementsService.update(id, displacementDto, user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Remover cilindrada', description: 'Remove uma cilindrada do sistema' })
  @ApiParam({ name: 'id', description: 'ID da cilindrada', type: 'number' })
  @ApiResponse({ status: 204, description: 'Cilindrada removida com sucesso' })
  @ApiResponse({ status: 404, description: 'Cilindrada não encontrada' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.displacementsService.delete(id);
  }
}
