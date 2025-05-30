/**
 * @module ProjectsController
 * @description
 * Controlador responsável pelo gerenciamento de projetos no sistema.
 * Fornece endpoints para CRUD de projetos e suas associações com
 * motores, cilindradas, potências, câmbios, emissões e testes.
 * Implementa validações de restrições e regras de negócio.
 */

/**
 * @class ProjectsController
 * @description
 * Implementa as rotas e lógica de controle para projetos.
 * Funcionalidades:
 * - Criação de novos projetos
 * - Listagem de projetos ativos
 * - Atualização de dados do projeto
 * - Remoção de projetos
 * - Gerenciamento de restrições
 * - Associação com componentes
 * - Controle de acesso baseado em roles
 * 
 * @property {ProjectsService} projectsService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ProjectsService, ProjectConstraints } from '../service/projects';
import { Projects } from '../models/entities/Projects';
import { CreateProjectDto, UpdateProjectDto } from '../dto/project.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { User } from '../decorators/user.decorator';

@ApiTags('Projetos')
@Controller('api/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Listar todos os projetos', 
    description: 'Retorna uma lista de todos os projetos cadastrados com seus relacionamentos'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Lista de projetos retornada com sucesso', 
    type: [Projects]
  })
  async findAll() {
    return this.projectsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Buscar projeto por ID', 
    description: 'Retorna um projeto pelo seu ID com todos os seus relacionamentos'
  })
  @ApiParam({ name: 'id', description: 'ID do projeto', type: 'number' })
  @ApiResponse({ status: 200, description: 'Projeto encontrado com sucesso', type: Projects })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.projectsService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ 
    summary: 'Criar novo projeto', 
    description: 'Cria um novo projeto com os dados fornecidos, incluindo seus relacionamentos com motores, cilindradas, potências, câmbios e emissões'
  })
  @ApiResponse({ status: 201, description: 'Projeto criado com sucesso', type: Projects })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() projectDto: CreateProjectDto, @User() user: any) {
    return this.projectsService.create(projectDto, user.userId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ 
    summary: 'Atualizar projeto', 
    description: 'Atualiza os dados de um projeto existente, incluindo seus relacionamentos'
  })
  @ApiParam({ name: 'id', description: 'ID do projeto', type: 'number' })
  @ApiResponse({ status: 200, description: 'Projeto atualizado com sucesso', type: Projects })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() projectDto: UpdateProjectDto,
    @User() user: any,
  ) {
    return this.projectsService.update(id, projectDto, user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ 
    summary: 'Remover projeto', 
    description: 'Remove um projeto do sistema, incluindo todos seus relacionamentos'
  })
  @ApiParam({ name: 'id', description: 'ID do projeto', type: 'number' })
  @ApiResponse({ status: 204, description: 'Projeto removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.projectsService.delete(id);
    return { message: 'Projeto removido com sucesso' };
  }

  @Get(':id/constraints')
  @ApiOperation({ 
    summary: 'Listar restrições do projeto', 
    description: 'Retorna todas as restrições associadas a um projeto específico: engines, displacements, powers, exchanges e emissions'
  })
  @ApiParam({ name: 'id', description: 'ID do projeto', type: 'number' })
  @ApiResponse({ status: 200, description: 'Restrições do projeto retornadas com sucesso' })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  async getProjectConstraints(@Param('id', ParseIntPipe) id: number) {
    return this.projectsService.getProjectConstraints(id);
  }
}
