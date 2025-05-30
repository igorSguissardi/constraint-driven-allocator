/**
 * @module EnginesController
 * @description
 * Controlador responsável pelo gerenciamento dos motores.
 * Fornece endpoints para CRUD de motores e suas associações
 * com projetos, cilindradas, potências e requisições de teste.
 */

/**
 * @class EnginesController
 * @description
 * Implementa as rotas e lógica de controle para motores.
 * Funcionalidades:
 * - Criação de novos motores
 * - Listagem de motores disponíveis
 * - Atualização de dados do motor
 * - Remoção de motores
 * - Associação com projetos e testes
 * - Gerenciamento de especificações técnicas
 * 
 * @property {EnginesService} enginesService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { EnginesService } from '../service/engines';
import { Engines } from '../models/entities/Engines';
import { CreateEngineDto, UpdateEngineDto } from '../dto/engine.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { User } from '../decorators/user.decorator';

@ApiTags('Motores')
@Controller('api/engines')
export class EnginesController {
  constructor(private readonly enginesService: EnginesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os motores', description: 'Retorna uma lista de todos os motores cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista de motores retornada com sucesso', type: [Engines] })
  async findAll() {
    return this.enginesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar motor por ID', description: 'Retorna um motor pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID do motor', type: 'number' })
  @ApiResponse({ status: 200, description: 'Motor encontrado com sucesso', type: Engines })
  @ApiResponse({ status: 404, description: 'Motor não encontrado' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.enginesService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Criar novo motor', description: 'Cria um novo motor com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Motor criado com sucesso', type: Engines })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() engineDto: CreateEngineDto, @User() user: any) {
    return this.enginesService.create(engineDto, user.userId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Atualizar motor', description: 'Atualiza os dados de um motor existente' })
  @ApiParam({ name: 'id', description: 'ID do motor', type: 'number' })
  @ApiResponse({ status: 200, description: 'Motor atualizado com sucesso', type: Engines })
  @ApiResponse({ status: 404, description: 'Motor não encontrado' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() engineDto: UpdateEngineDto,
    @User() user: any,
  ) {
    return this.enginesService.update(id, engineDto, user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Remover motor', description: 'Remove um motor do sistema' })
  @ApiParam({ name: 'id', description: 'ID do motor', type: 'number' })
  @ApiResponse({ status: 204, description: 'Motor removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Motor não encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.enginesService.delete(id);
  }
}
