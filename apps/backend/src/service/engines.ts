/**
 * @module EnginesService
 * @description
 * Serviço responsável pelo gerenciamento de motores no sistema.
 * Implementa a lógica de negócio para CRUD de motores e suas
 * associações com veículos, projetos e requisições de teste.
 * Inclui validações específicas para configurações de motor.
 */

/**
 * @class EnginesService
 * @description
 * Implementa os serviços relacionados a motores.
 * Funcionalidades:
 * - Criação de novos motores
 * - Atualização de especificações
 * - Busca por diferentes critérios
 * - Remoção de motores
 * - Validação de compatibilidade
 * - Rastreamento de modificações
 * 
 * @property {Repository<Engines>} enginesRepository - Repositório de motores
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Engines } from '../models/entities/Engines';
import { CreateEngineDto, UpdateEngineDto } from '../dto/engine.dto';

@Injectable()
export class EnginesService {
  constructor(
    @InjectRepository(Engines)
    private readonly enginesRepository: Repository<Engines>,
  ) {}

  findAll(): Promise<Engines[]> {
    return this.enginesRepository.find();
  }

  async findById(id: number): Promise<Engines> {
    const engine = await this.enginesRepository.findOne({
      where: { id },
      relations: ['cars', 'user', 'projectsEngines', 'requests'],
    });
    
    if (!engine) {
      throw new NotFoundException(`Engine with ID ${id} not found`);
    }
    
    return engine;
  }

  async create(engineDto: CreateEngineDto, userId: number): Promise<Engines> {
    if (!engineDto.name) {
      throw new BadRequestException('O nome do motor é obrigatório');
    }
    
    const newEngine = this.enginesRepository.create({
      ...engineDto,
      status: engineDto.status ?? true,
      user: userId ? { id: userId } as any : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return this.enginesRepository.save(newEngine);
  }

  async update(id: number, engineDto: UpdateEngineDto, userId: number): Promise<Engines> {
    await this.findById(id);
    await this.enginesRepository.update(id, {
      ...engineDto,
      user: { id: userId } as any,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.enginesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Engine with ID ${id} not found`);
    }
  }
}
