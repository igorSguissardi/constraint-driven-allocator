/**
 * @module ExchangesController
 * @description
 * Controlador responsável pelo gerenciamento dos câmbios dos veículos.
 * Fornece endpoints para CRUD de tipos de câmbio e suas associações
 * com projetos, motores e requisições de teste.
 */

/**
 * @class ExchangesController
 * @description
 * Implementa as rotas e lógica de controle para câmbios.
 * Funcionalidades:
 * - Criação de novos tipos de câmbio
 * - Listagem de câmbios disponíveis
 * - Atualização de dados do câmbio
 * - Remoção de câmbios
 * - Associação com projetos e veículos
 * - Validação de compatibilidade com motores
 * 
 * @property {ExchangesService} exchangesService - Serviço que implementa a lógica de negócio
 */

import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ExchangesService } from '../service/exchanges';
import { Exchanges } from '../models/entities/Exchanges';
import { CreateExchangeDto, UpdateExchangeDto } from '../dto/exchange.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { User } from '../decorators/user.decorator';

@ApiTags('Câmbios')
@Controller('api/exchanges')
export class ExchangesController {
  constructor(private readonly exchangesService: ExchangesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os câmbios', description: 'Retorna uma lista de todos os câmbios cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista de câmbios retornada com sucesso', type: [Exchanges] })
  async findAll() {
    return this.exchangesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar câmbio por ID', description: 'Retorna um câmbio pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID do câmbio', type: 'number' })
  @ApiResponse({ status: 200, description: 'Câmbio encontrado com sucesso', type: Exchanges })
  @ApiResponse({ status: 404, description: 'Câmbio não encontrado' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.exchangesService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Criar novo câmbio', description: 'Cria um novo câmbio com os dados fornecidos' })
  @ApiResponse({ status: 201, description: 'Câmbio criado com sucesso', type: Exchanges })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async create(@Body() exchangeDto: CreateExchangeDto, @User() user: any) {
    return this.exchangesService.create(exchangeDto, user.userId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Atualizar câmbio', description: 'Atualiza os dados de um câmbio existente' })
  @ApiParam({ name: 'id', description: 'ID do câmbio', type: 'number' })
  @ApiResponse({ status: 200, description: 'Câmbio atualizado com sucesso', type: Exchanges })
  @ApiResponse({ status: 404, description: 'Câmbio não encontrado' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() exchangeDto: UpdateExchangeDto,
    @User() user: any,
  ) {
    return this.exchangesService.update(id, exchangeDto, user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2)
  @ApiOperation({ summary: 'Remover câmbio', description: 'Remove um câmbio do sistema' })
  @ApiParam({ name: 'id', description: 'ID do câmbio', type: 'number' })
  @ApiResponse({ status: 204, description: 'Câmbio removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Câmbio não encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.exchangesService.delete(id);
  }
}
