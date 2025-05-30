/**
 * @module TestsController
 * @description
 * Controlador responsável pelo gerenciamento dos testes do sistema.
 * Fornece endpoints para CRUD de testes e suas associações com
 * requisições, veículos e projetos. Gerencia a configuração
 * e parametrização dos diferentes tipos de testes disponíveis.
 */

/**
 * @class TestsController
 * @description
 * Implementa as rotas e lógica de controle para testes.
 * Funcionalidades:
 * - Criação de novos tipos de teste
 * - Listagem de testes disponíveis
 * - Atualização de configurações
 * - Remoção de testes
 * - Associação com requisições
 * - Validação de parâmetros
 * 
 * @property {TestsService} testsService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { TestsService } from '../service/tests';
import { Tests } from '../models/entities/Tests';
import { CreateTestDto, UpdateTestDto } from '../dto/test.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';

@ApiTags('Testes')
@Controller('api/tests')
export class TestsController {
  constructor(private readonly testsService: TestsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os testes', description: 'Retorna uma lista de todos os testes cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista de testes retornada com sucesso', type: [Tests] })
  async findAll() {
    return this.testsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar teste por ID', description: 'Retorna um teste pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID do teste', type: 'number' })
  @ApiResponse({ status: 200, description: 'Teste encontrado com sucesso', type: Tests })
  @ApiResponse({ status: 404, description: 'Teste não encontrado' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.testsService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Criar novo teste', description: 'Cria um novo teste com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Teste criado com sucesso', type: Tests })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() testDto: CreateTestDto) {
    return this.testsService.create(testDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Atualizar teste', description: 'Atualiza os dados de um teste existente' })
  @ApiParam({ name: 'id', description: 'ID do teste', type: 'number' })
  @ApiResponse({ status: 200, description: 'Teste atualizado com sucesso', type: Tests })
  @ApiResponse({ status: 404, description: 'Teste não encontrado' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() testDto: UpdateTestDto,
  ) {
    return this.testsService.update(id, testDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Remover teste', description: 'Remove um teste do sistema' })
  @ApiParam({ name: 'id', description: 'ID do teste', type: 'number' })
  @ApiResponse({ status: 204, description: 'Teste removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Teste não encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.testsService.delete(id);
  }
}
