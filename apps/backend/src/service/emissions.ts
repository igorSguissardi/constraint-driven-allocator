/**
 * @module EmissionsService
 * @description
 * Serviço responsável pelo gerenciamento de emissões no sistema.
 * Implementa a lógica de negócio para CRUD de emissões e suas
 * associações com veículos, projetos e requisições de teste.
 * Inclui validações e controles específicos de níveis de emissão.
 */

/**
 * @class EmissionsService
 * @description
 * Implementa os serviços relacionados a emissões.
 * Funcionalidades:
 * - Criação de novos níveis de emissão
 * - Atualização de padrões
 * - Busca por diferentes critérios
 * - Remoção de emissões
 * - Validação de conformidade
 * - Rastreamento de alterações
 * 
 * @property {Repository<Emissions>} emissionsRepository - Repositório de emissões
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Emissions } from '../models/entities/Emissions';
import { CreateEmissionDto, UpdateEmissionDto } from '../dto/emission.dto';

@Injectable()
export class EmissionsService {
  constructor(
    @InjectRepository(Emissions)
    private readonly emissionsRepository: Repository<Emissions>,
  ) {}

  findAll(): Promise<Emissions[]> {
    return this.emissionsRepository.find();
  }

  async findById(id: number): Promise<Emissions> {
    const emission = await this.emissionsRepository.findOne({
      where: { id },
      relations: ['cars', 'user', 'projectsEmissions', 'requests'],
    });
    
    if (!emission) {
      throw new NotFoundException(`Emission with ID ${id} not found`);
    }
    
    return emission;
  }

  async create(emissionDto: CreateEmissionDto, userId: number): Promise<Emissions> {
    if (!emissionDto.name) {
      throw new BadRequestException('O nome da emissão é obrigatório');
    }
    
    const newEmission = this.emissionsRepository.create({
      ...emissionDto,
      user: { id: userId } as any,
      status: emissionDto.status ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return this.emissionsRepository.save(newEmission);
  }

  async update(id: number, emissionDto: UpdateEmissionDto, userId: number): Promise<Emissions> {
    await this.findById(id);
    await this.emissionsRepository.update(id, {
      ...emissionDto,
      user: { id: userId } as any,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.emissionsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Emission with ID ${id} not found`);
    }
  }
}
