/**
 * @module TestsService
 * @description
 * Serviço responsável pelo gerenciamento dos testes no sistema.
 * Implementa a lógica de negócio para CRUD de testes e suas
 * associações com requisições, veículos e projetos. Inclui
 * configurações específicas para cada tipo de teste.
 */

/**
 * @class TestsService
 * @description
 * Implementa os serviços relacionados a testes.
 * Funcionalidades:
 * - Criação de novos tipos de teste
 * - Atualização de parâmetros
 * - Busca por diferentes critérios
 * - Remoção de testes
 * - Validação de configurações
 * - Gerenciamento de alocações
 * 
 * @property {Repository<Tests>} testsRepository - Repositório de testes
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tests } from '../models/entities/Tests';
import { CreateTestDto, UpdateTestDto } from '../dto/test.dto';

@Injectable()
export class TestsService {
  constructor(
    @InjectRepository(Tests)
    private testsRepository: Repository<Tests>,
  ) {}

  async findAll(): Promise<Tests[]> {
    return this.testsRepository.find();
  }

  async findById(id: number): Promise<Tests> {
    const test = await this.testsRepository.findOne({ 
      where: { id },
      relations: ['requests', 'testsCars']
    });
    
    if (!test) {
      throw new NotFoundException(`Teste com ID ${id} não encontrado`);
    }
    
    return test;
  }

  async create(testDto: CreateTestDto): Promise<Tests> {
    if (!testDto.name) {
      throw new BadRequestException('Nome é obrigatório');
    }
    
    const test = this.testsRepository.create({
      ...testDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    
    return this.testsRepository.save(test);
  }

  async update(id: number, testDto: UpdateTestDto): Promise<Tests> {
    const test = await this.findById(id);
    
    Object.assign(test, {
      ...testDto,
      updatedAt: new Date(),
    });
    
    return this.testsRepository.save(test);
  }

  async delete(id: number): Promise<void> {
    const test = await this.findById(id);
    
    await this.testsRepository.remove(test);
  }
}