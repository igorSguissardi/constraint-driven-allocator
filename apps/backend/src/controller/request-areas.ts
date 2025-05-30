/**
 * @module RequestAreasController
 * @description
 * Controlador responsável pelo gerenciamento das áreas de requisição.
 * Fornece endpoints para CRUD de áreas onde os testes podem ser 
 * realizados, incluindo suas características e restrições específicas.
 */

/**
 * @class RequestAreasController
 * @description
 * Implementa as rotas e lógica de controle para áreas de requisição.
 * Funcionalidades:
 * - Criação de novas áreas de teste
 * - Listagem de áreas disponíveis
 * - Atualização de dados da área
 * - Remoção de áreas
 * - Verificação de disponibilidade
 * - Gerenciamento de capacidade
 * 
 * @property {RequestAreasService} requestAreasService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { RequestAreasService } from '../service/request-areas';
import { RequestAreas } from '../models/entities/RequestAreas';
import { CreateRequestAreaDto, UpdateRequestAreaDto } from '../dto/request-area.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';

@ApiTags('Áreas de Requisição')
@Controller('api/request-areas')
export class RequestAreasController {
  constructor(private readonly requestAreasService: RequestAreasService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Listar todas as áreas de requisição', 
    description: 'Retorna uma lista de todas as áreas de requisição cadastradas' 
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Lista de áreas de requisição retornada com sucesso', 
    type: [RequestAreas] 
  })
  async findAll() {
    return this.requestAreasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Buscar área de requisição por ID', 
    description: 'Retorna uma área de requisição pelo seu ID' 
  })
  @ApiParam({ name: 'id', description: 'ID da área de requisição', type: 'number' })
  @ApiResponse({ status: 200, description: 'Área de requisição encontrada com sucesso', type: RequestAreas })
  @ApiResponse({ status: 404, description: 'Área de requisição não encontrada' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.requestAreasService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ 
    summary: 'Criar nova área de requisição', 
    description: 'Cria uma nova área de requisição com os dados fornecidos' 
  })
  @ApiResponse({ status: 201, description: 'Área de requisição criada com sucesso', type: RequestAreas })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() requestAreaDto: CreateRequestAreaDto) {
    return this.requestAreasService.create(requestAreaDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ 
    summary: 'Atualizar área de requisição', 
    description: 'Atualiza os dados de uma área de requisição existente' 
  })
  @ApiParam({ name: 'id', description: 'ID da área de requisição', type: 'number' })
  @ApiResponse({ status: 200, description: 'Área de requisição atualizada com sucesso', type: RequestAreas })
  @ApiResponse({ status: 404, description: 'Área de requisição não encontrada' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() requestAreaDto: UpdateRequestAreaDto,
  ) {
    return this.requestAreasService.update(id, requestAreaDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ 
    summary: 'Remover área de requisição', 
    description: 'Remove uma área de requisição do sistema' 
  })
  @ApiParam({ name: 'id', description: 'ID da área de requisição', type: 'number' })
  @ApiResponse({ status: 204, description: 'Área de requisição removida com sucesso' })
  @ApiResponse({ status: 404, description: 'Área de requisição não encontrada' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.requestAreasService.delete(id);
    return { message: 'Área de requisição removida com sucesso' };
  }
}
