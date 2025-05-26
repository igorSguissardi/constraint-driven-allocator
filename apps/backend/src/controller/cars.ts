import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Delete } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CarsService } from '../service/cars';
import { CreateCarDto, UpdateCarDto } from '../dto/car.dto';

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

  @Get(':id')
  @ApiOperation({ summary: 'Buscar carro por ID', description: 'Retorna um carro pelo seu ID' })
  @ApiParam({ name: 'id', description: 'ID do carro', type: 'number' })
  @ApiResponse({ status: 200, description: 'Carro encontrado com sucesso' })
  @ApiResponse({ status: 404, description: 'Carro não encontrado' })
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.findById(id);
  }

  @Post()
  @ApiOperation({ 
    summary: 'Criar novo carro', 
    description: 'Cria um novo carro com os dados fornecidos e associa aos testes especificados' 
  })
  @ApiResponse({ status: 201, description: 'Carro criado com sucesso e relacionamentos com testes estabelecidos' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou relacionamentos não encontrados' })
  create(@Body() dto: CreateCarDto) {
    return this.carsService.create(dto);
  }

  @Put(':id')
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
}
