/**
 * @module DisplacementsService
 * @description
 * Serviço responsável pelo gerenciamento de cilindradas no sistema.
 * Implementa a lógica de negócio para CRUD de cilindradas e suas
 * associações com veículos, projetos e requisições de teste.
 */

/**
 * @class DisplacementsService
 * @description
 * Implementa os serviços relacionados a cilindradas.
 * Funcionalidades:
 * - Criação de novas cilindradas
 * - Atualização de dados
 * - Busca por diferentes critérios
 * - Remoção de cilindradas
 * - Validação de dados
 * - Rastreamento de mudanças
 * 
 * @property {Repository<Displacements>} displacementsRepository - Repositório de cilindradas
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Displacements } from '../models/entities/Displacements';
import { CreateDisplacementDto, UpdateDisplacementDto } from '../dto/displacement.dto';

@Injectable()
export class DisplacementsService {
  constructor(
    @InjectRepository(Displacements)
    private readonly displacementsRepository: Repository<Displacements>,
  ) {}

  findAll(): Promise<Displacements[]> {
    return this.displacementsRepository.find();
  }

  async findById(id: number): Promise<Displacements> {
    const displacement = await this.displacementsRepository.findOne({
      where: { id },
      relations: ['cars', 'user', 'projectsDisplacements', 'requests'],
    });
    
    if (!displacement) {
      throw new NotFoundException(`Displacement with ID ${id} not found`);
    }
    
    return displacement;
  }

  async create(displacementDto: CreateDisplacementDto, userId: number): Promise<Displacements> {
    if (!displacementDto.name) {
      throw new BadRequestException('O nome do deslocamento é obrigatório');
    }
    
    const newDisplacement = this.displacementsRepository.create({
      ...displacementDto,
      user: { id: userId } as any,
      status: displacementDto.status ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return this.displacementsRepository.save(newDisplacement);
  }

  async update(id: number, displacementDto: UpdateDisplacementDto, userId: number): Promise<Displacements> {
    await this.findById(id);
    await this.displacementsRepository.update(id, {
      ...displacementDto,
      user: { id: userId } as any,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.displacementsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Displacement with ID ${id} not found`);
    }
  }
}
