/**
 * @module CarsController
 * @description
 * Controlador responsável pelo gerenciamento de veículos no sistema.
 * Fornece endpoints para CRUD de carros e operações relacionadas
 * como alocação e desalocação de testes, atualização de status
 * e consulta de disponibilidade.
 */

/**
 * @class CarsController
 * @description
 * Implementa as rotas e lógica de controle para veículos.
 * Funcionalidades:
 * - Criação de veículos
 * - Listagem de veículos por projeto
 * - Atualização de dados do veículo
 * - Remoção de veículos
 * - Gerenciamento de testes associados
 * - Consulta de disponibilidade
 * 
 * @property {CarsService} carsService - Serviço que implementa a lógica de negócio
 */

import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Delete, UseGuards, Patch } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CarsService } from '../service/cars';
import { CreateCarDto, UpdateCarDto } from '../dto/car.dto';
import { CreateMultipleCarsDto } from '../dto/multiple-cars.dto';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';
import { RolesGuard } from '../modules/roles.guard';
import { Roles } from '../decorators/roles.decorator';

@ApiTags('Carros')
@Controller('api/cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os carros', description: 'Retorna uma lista de todos os carros cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista de carros retornada com sucesso' })
  findAll() {
    return this.carsService.findAll();
  }

  @Get('project/:projectId')
  @ApiOperation({ 
    summary: 'Listar carros por projeto', 
    description: 'Retorna uma lista de todos os carros associados a um projeto específico' 
  })
  @ApiParam({ name: 'projectId', description: 'ID do projeto', type: 'number' })
  @ApiResponse({ status: 200, description: 'Lista de carros do projeto retornada com sucesso' })
  @ApiResponse({ status: 404, description: 'Projeto não encontrado' })
  findByProjectId(@Param('projectId', ParseIntPipe) projectId: number) {
    return this.carsService.findByProjectId(projectId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar carro por ID', description: 'Retorna um carro pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID do carro', type: 'number' })
  @ApiResponse({ status: 200, description: 'Carro encontrado com sucesso' })
  @ApiResponse({ status: 404, description: 'Carro não encontrado' })
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.findById(id);
  }

  @Post()
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(1, 2, 3)
  @ApiOperation({ 
    summary: 'Criar novo carro', 
    description: 'Cria um novo carro com os dados fornecidos e associa aos testes especificados' 
  })
  @ApiResponse({ status: 201, description: 'Carro criado com sucesso e relacionamentos com testes estabelecidos' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou relacionamentos não encontrados' })
  create(@Body() dto: CreateCarDto) {
    return this.carsService.create(dto);
  }

  @Post('batch')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(1, 2, 3)
  @ApiOperation({ 
    summary: 'Criar múltiplos carros', 
    description: 'Cria vários carros em uma única operação para melhor performance' 
  })
  @ApiResponse({ status: 201, description: 'Carros criados com sucesso e relacionamentos com testes estabelecidos' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou relacionamentos não encontrados' })
  createMultiple(@Body() dto: CreateMultipleCarsDto) {
    return this.carsService.createMultiple(dto);
  }

  @Put(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(1, 2, 3)
  @ApiOperation({ 
    summary: 'Atualizar carro', 
    description: 'Atualiza os dados de um carro existente e seus relacionamentos com testes' 
  })
  @ApiParam({ name: 'id', description: 'ID do carro', type: 'number' })
  @ApiResponse({ status: 200, description: 'Carro atualizado com sucesso e relacionamentos atualizados' })
  @ApiResponse({ status: 404, description: 'Carro não encontrado' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou relacionamentos não encontrados' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCarDto) {
    return this.carsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(1, 2, 3)
  @ApiOperation({ summary: 'Remover carro', description: 'Remove um carro com base no ID fornecido' })
  @ApiParam({ name: 'id', description: 'ID do carro', type: 'number' })
  @ApiResponse({ status: 204, description: 'Carro removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Carro não encontrado' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.remove(id);
  }

  @Get(':id/tests')
  @ApiOperation({ summary: 'Listar todos os testes de um carro', description: 'Retorna todos os testes associados a um carro pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID do carro', type: 'number' })
  @ApiResponse({ status: 200, description: 'Lista de testes retornada com sucesso' })
  findTestsByCarId(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.findTestsByCarId(id);
  }

  @Get(':id/requests')
  @ApiOperation({ 
    summary: 'Buscar demandas de teste do carro', 
    description: 'Retorna todas as demandas de teste associadas a um carro específico' 
  })
  @ApiParam({ name: 'id', description: 'ID do carro', type: 'number' })
  @ApiResponse({ status: 200, description: 'Lista de demandas de teste retornada com sucesso' })
  @ApiResponse({ status: 404, description: 'Carro não encontrado' })
  findRequestsByCarId(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.findRequestsByCarId(id);
  }

  @Get(':carId/uncouple-request/:requestId')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(1, 2, 3)
  @ApiOperation({ 
    summary: 'Desacoplar demanda de teste do carro', 
    description: 'Remove a associação entre uma demanda de teste e um carro' 
  })
  @ApiParam({ name: 'carId', description: 'ID do carro', type: 'number' })
  @ApiParam({ name: 'requestId', description: 'ID da demanda de teste', type: 'number' })
  @ApiResponse({ status: 200, description: 'Demanda desacoplada com sucesso' })
  @ApiResponse({ status: 404, description: 'Carro ou demanda não encontrada' })
  uncoupleRequestFromCar(
    @Param('carId', ParseIntPipe) carId: number,
    @Param('requestId', ParseIntPipe) requestId: number
  ) {
    console.log(`Desacoplando request ${requestId} do carro ${carId}`);
    return this.carsService.uncoupleRequestFromCar(carId, requestId);
  }

  @Get(':carId/couple-request/:requestId')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(1, 2, 3)
  @ApiOperation({ 
    summary: 'Acoplar demanda de teste do carro', 
    description: 'Acopla a associação entre uma demanda de teste e um carro' 
  })
  @ApiParam({ name: 'carId', description: 'ID do carro', type: 'number' })
  @ApiParam({ name: 'requestId', description: 'ID da demanda de teste', type: 'number' })
  @ApiResponse({ status: 200, description: 'Demanda acoplada com sucesso' })
  @ApiResponse({ status: 404, description: 'Carro ou demanda não encontrada' })
  coupleRequestFromCar(
    @Param('carId', ParseIntPipe) carId: number,
    @Param('requestId', ParseIntPipe) requestId: number
  ) {
    return this.carsService.coupleRequestFromCar(carId, requestId);
  }
}
