/**
 * @module RequestAreasService
 * @description
 * Serviço responsável pelo gerenciamento das áreas de requisição.
 * Implementa a lógica de negócio para CRUD de áreas e suas
 * associações com usuários e requisições. Permite organização
 * e controle das áreas onde os testes são realizados.
 */

/**
 * @class RequestAreasService
 * @description
 * Implementa os serviços relacionados às áreas de requisição.
 * Funcionalidades:
 * - Criação de novas áreas
 * - Atualização de dados
 * - Busca por diferentes critérios
 * - Remoção de áreas
 * - Gerenciamento de usuários associados
 * - Validação de capacidade
 * 
 * @property {Repository<RequestAreas>} requestAreasRepository - Repositório de áreas
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RequestAreas } from '../models/entities/RequestAreas';
import { CreateRequestAreaDto, UpdateRequestAreaDto } from '../dto/request-area.dto';

@Injectable()
export class RequestAreasService {
  constructor(
    @InjectRepository(RequestAreas)
    private requestAreasRepository: Repository<RequestAreas>,
  ) {}

  async findAll(): Promise<RequestAreas[]> {
    return this.requestAreasRepository.find({
      relations: ['users'],
    });
  }

  async findById(id: number): Promise<RequestAreas> {
    const requestArea = await this.requestAreasRepository.findOne({
      where: { id },
      relations: ['users'],
    });

    if (!requestArea) {
      throw new NotFoundException(`Área de requisição com ID ${id} não encontrada`);
    }

    return requestArea;
  }

  async create(requestAreaDto: CreateRequestAreaDto): Promise<RequestAreas> {
    const requestArea = this.requestAreasRepository.create({
      name: requestAreaDto.name,
      createdAt: new Date(),
    });

    return this.requestAreasRepository.save(requestArea);
  }

  async update(id: number, requestAreaDto: UpdateRequestAreaDto): Promise<RequestAreas> {
    const requestArea = await this.findById(id);

    if (requestAreaDto.name !== undefined) {
      requestArea.name = requestAreaDto.name;
    }

    return this.requestAreasRepository.save(requestArea);
  }

  async delete(id: number): Promise<void> {
    const requestArea = await this.findById(id);
    await this.requestAreasRepository.remove(requestArea);
  }
}
