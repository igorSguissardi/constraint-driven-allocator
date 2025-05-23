import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { EmissionsService } from '../service/emissions';
import { Emissions } from '../models/entities/Emissions';
import { CreateEmissionDto, UpdateEmissionDto } from '../dto/emission.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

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
  @ApiOperation({ summary: 'Criar nova emissão', description: 'Cria um novo padrão de emissão com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Padrão de emissão criado com sucesso', type: Emissions })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() emissionDto: CreateEmissionDto) {
    return this.emissionsService.create(emissionDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar emissão', description: 'Atualiza os dados de um padrão de emissão existente' })
  @ApiParam({ name: 'id', description: 'ID da emissão', type: 'number' })
  @ApiResponse({ status: 200, description: 'Padrão de emissão atualizado com sucesso', type: Emissions })
  @ApiResponse({ status: 404, description: 'Padrão de emissão não encontrado' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() emissionDto: UpdateEmissionDto,
  ) {
    return this.emissionsService.update(id, emissionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover emissão', description: 'Remove um padrão de emissão do sistema' })
  @ApiParam({ name: 'id', description: 'ID da emissão', type: 'number' })
  @ApiResponse({ status: 204, description: 'Padrão de emissão removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Padrão de emissão não encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.emissionsService.delete(id);
  }
}
