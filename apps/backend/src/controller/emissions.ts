/**
 * @module EmissionsController 
 * @description
 * Controlador responsável pelo gerenciamento das emissões dos veículos.
 * Fornece endpoints para CRUD de níveis de emissão e suas associações
 * com projetos, motores e requisições de teste.
 */

/**
 * @class EmissionsController
 * @description
 * Implementa as rotas e lógica de controle para emissões.
 * Funcionalidades:
 * - Criação de novos níveis de emissão
 * - Listagem de emissões disponíveis
 * - Atualização de dados de emissão
 * - Remoção de emissões
 * - Associação com projetos e motores
 * - Validação de conformidade
 * 
 * @property {EmissionsService} emissionsService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { EmissionsService } from '../service/emissions';
import { Emissions } from '../models/entities/Emissions';
import { CreateEmissionDto, UpdateEmissionDto } from '../dto/emission.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { User } from '../decorators/user.decorator';

@ApiTags('Emissões')
@Controller('api/emissions')
export class EmissionsController {
  constructor(private readonly emissionsService: EmissionsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as emissões', description: 'Retorna uma lista de todos os padrões de emissão cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista de padrões de emissão retornada com sucesso', type: [Emissions] })
  async findAll() {
    return this.emissionsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar emissão por ID', description: 'Retorna um padrão de emissão pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID da emissão', type: 'number' })
  @ApiResponse({ status: 200, description: 'Padrão de emissão encontrado com sucesso', type: Emissions })
  @ApiResponse({ status: 404, description: 'Padrão de emissão não encontrado' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.emissionsService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Criar nova emissão', description: 'Cria uma nova emissão com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Emissão criada com sucesso', type: Emissions })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() emissionDto: CreateEmissionDto, @User() user: any) {
    return this.emissionsService.create(emissionDto, user.userId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Atualizar emissão', description: 'Atualiza os dados de uma emissão existente' })
  @ApiParam({ name: 'id', description: 'ID da emissão', type: 'number' })
  @ApiResponse({ status: 200, description: 'Emissão atualizada com sucesso', type: Emissions })
  @ApiResponse({ status: 404, description: 'Emissão não encontrada' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() emissionDto: UpdateEmissionDto,
    @User() user: any,
  ) {
    return this.emissionsService.update(id, emissionDto, user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Remover emissão', description: 'Remove um padrão de emissão do sistema' })
  @ApiParam({ name: 'id', description: 'ID da emissão', type: 'number' })
  @ApiResponse({ status: 204, description: 'Padrão de emissão removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Padrão de emissão não encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.emissionsService.delete(id);
  }
}
