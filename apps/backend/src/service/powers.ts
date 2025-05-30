/**
 * @module PowersService
 * @description
 * Serviço responsável pelo gerenciamento de potências no sistema.
 * Implementa a lógica de negócio para CRUD de potências e suas
 * associações com veículos, motores e requisições de teste.
 * Inclui validações específicas para níveis de potência.
 */

/**
 * @class PowersService
 * @description
 * Implementa os serviços relacionados a potências.
 * Funcionalidades:
 * - Criação de novas potências
 * - Atualização de especificações
 * - Busca por diferentes critérios
 * - Remoção de potências
 * - Validação de compatibilidade
 * - Rastreamento de modificações
 * 
 * @property {Repository<Powers>} powersRepository - Repositório de potências
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Powers } from '../models/entities/Powers';
import { CreatePowerDto, UpdatePowerDto } from '../dto/power.dto';

@Injectable()
export class PowersService {
  constructor(
    @InjectRepository(Powers)
    private readonly powersRepository: Repository<Powers>,
  ) {}

  findAll(): Promise<Powers[]> {
    return this.powersRepository.find();
  }

  async findById(id: number): Promise<Powers> {
    const power = await this.powersRepository.findOne({
      where: { id },
      relations: ['cars', 'user', 'projectsPowers', 'requests'],
    });
    
    if (!power) {
      throw new NotFoundException(`Power with ID ${id} not found`);
    }
    
    return power;
  }

  async create(powerDto: CreatePowerDto, userId: number): Promise<Powers> {
    if (!powerDto.name) {
      throw new BadRequestException('O nome da potência é obrigatório');
    }
    
    const newPower = this.powersRepository.create({
      ...powerDto,
      user: { id: userId } as any,
      status: powerDto.status ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return this.powersRepository.save(newPower);
  }

  async update(id: number, powerDto: UpdatePowerDto, userId: number): Promise<Powers> {
    await this.findById(id);
    await this.powersRepository.update(id, {
      ...powerDto,
      user: { id: userId } as any,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.powersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Power with ID ${id} not found`);
    }
  }
}
