import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { PowersService } from '../service/powers';
import { Powers } from '../models/entities/Powers';
import { CreatePowerDto, UpdatePowerDto } from '../dto/power.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('Potências')
@Controller('api/powers')
export class PowersController {
  constructor(private readonly powersService: PowersService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as potências', description: 'Retorna uma lista de todas as potências cadastradas' })
  @ApiResponse({ status: 200, description: 'Lista de potências retornada com sucesso', type: [Powers] })
  async findAll() {
    return this.powersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar potência por ID', description: 'Retorna uma potência pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID da potência', type: 'number' })
  @ApiResponse({ status: 200, description: 'Potência encontrada com sucesso', type: Powers })
  @ApiResponse({ status: 404, description: 'Potência não encontrada' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.powersService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Criar nova potência', description: 'Cria uma nova potência com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Potência criada com sucesso', type: Powers })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() powerDto: CreatePowerDto) {
    return this.powersService.create(powerDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar potência', description: 'Atualiza os dados de uma potência existente' })
  @ApiParam({ name: 'id', description: 'ID da potência', type: 'number' })
  @ApiResponse({ status: 200, description: 'Potência atualizada com sucesso', type: Powers })
  @ApiResponse({ status: 404, description: 'Potência não encontrada' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() powerDto: UpdatePowerDto,
  ) {
    return this.powersService.update(id, powerDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover potência', description: 'Remove uma potência do sistema' })
  @ApiParam({ name: 'id', description: 'ID da potência', type: 'number' })
  @ApiResponse({ status: 204, description: 'Potência removida com sucesso' })
  @ApiResponse({ status: 404, description: 'Potência não encontrada' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.powersService.delete(id);
  }
}
