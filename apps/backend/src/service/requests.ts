/**
 * @module RequestsService
 * @description
 * Serviço responsável pelo gerenciamento de requisições de teste.
 * Implementa a lógica de negócio para CRUD de requisições e suas
 * associações com projetos, veículos, motores e outros componentes.
 * Gerencia o ciclo de vida completo das requisições no sistema.
 */

/**
 * @class RequestsService
 * @description
 * Implementa os serviços relacionados a requisições.
 * Funcionalidades:
 * - Criação de novas requisições
 * - Atualização de dados e relacionamentos
 * - Busca por diferentes critérios
 * - Remoção de requisições
 * - Validação de componentes
 * - Gerenciamento de usuários
 * 
 * @property {Repository<Requests>} requestsRepository - Repositório de requisições
 * @property {Repository<Tests>} testsRepository - Repositório de testes
 * @property {Repository<Projects>} projectsRepository - Repositório de projetos
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Requests } from '../models/entities/Requests';
import { Tests } from '../models/entities/Tests';
import { Projects } from '../models/entities/Projects';
import { Engines } from '../models/entities/Engines';
import { Displacements } from '../models/entities/Displacements';
import { Powers } from '../models/entities/Powers';
import { Exchanges } from '../models/entities/Exchanges';
import { Emissions } from '../models/entities/Emissions';
import { Users } from '../models/entities/Users';
import { Cars } from '../models/entities/Cars';
import { CreateRequestDto, UpdateRequestDto } from '../dto/request.dto';

@Injectable()
export class RequestsService {
  constructor(
    @InjectRepository(Requests)
    private requestsRepository: Repository<Requests>,
    @InjectRepository(Tests)
    private testsRepository: Repository<Tests>,
    @InjectRepository(Projects)
    private projectsRepository: Repository<Projects>,
    @InjectRepository(Engines)
    private enginesRepository: Repository<Engines>,
    @InjectRepository(Displacements)
    private displacementsRepository: Repository<Displacements>,
    @InjectRepository(Powers)
    private powersRepository: Repository<Powers>,
    @InjectRepository(Exchanges)
    private exchangesRepository: Repository<Exchanges>,
    @InjectRepository(Emissions)
    private emissionsRepository: Repository<Emissions>,
    @InjectRepository(Cars)
    private carsRepository: Repository<Cars>,
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
  ) {}

  async findAll(): Promise<Requests[]> {
    return this.requestsRepository.find({
      relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
    });
  }

  async findById(id: number): Promise<Requests> {
    const request = await this.requestsRepository.findOne({
      where: { id },
      relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
    });
    if (!request) {
      throw new NotFoundException(`Demanda de teste com ID ${id} não encontrada`);
    }
    return request;
  }

  async create(dto: CreateRequestDto, userId: number): Promise<Requests> {
    // Validar se os IDs de relacionamento existem
    const testExists = await this.testsRepository.findOne({ where: { id: dto.testId } });
    if (!testExists) {
      throw new BadRequestException(`Teste com ID ${dto.testId} não encontrado`);
    }

    const projectExists = await this.projectsRepository.findOne({ where: { id: dto.projectId } });
    if (!projectExists) {
      throw new BadRequestException(`Projeto com ID ${dto.projectId} não encontrado`);
    }

    if (dto.engineId) {
      const engineExists = await this.enginesRepository.findOne({ where: { id: dto.engineId } });
      if (!engineExists) {
        throw new BadRequestException(`Motor com ID ${dto.engineId} não encontrado`);
      }
    }

    if (dto.displacementId) {
      const displacementExists = await this.displacementsRepository.findOne({ where: { id: dto.displacementId } });
      if (!displacementExists) {
        throw new BadRequestException(`Cilindrada com ID ${dto.displacementId} não encontrada`);
      }
    }

    if (dto.powerId) {
      const powerExists = await this.powersRepository.findOne({ where: { id: dto.powerId } });
      if (!powerExists) {
        throw new BadRequestException(`Potência com ID ${dto.powerId} não encontrada`);
      }
    }

    if (dto.carId) {
      const carExists = await this.carsRepository.findOne({ where: { id: dto.carId } });
      if (!carExists) {
        throw new BadRequestException(`Carro com ID ${dto.carId} não encontrado`);
      }
    }

    if (dto.exchangeId) {
      const exchangeExists = await this.exchangesRepository.findOne({ where: { id: dto.exchangeId } });
      if (!exchangeExists) {
        throw new BadRequestException(`Câmbio com ID ${dto.exchangeId} não encontrado`);
      }
    }

    if (dto.emissionId) {
      const emissionExists = await this.emissionsRepository.findOne({ where: { id: dto.emissionId } });
      if (!emissionExists) {
        throw new BadRequestException(`Emissão com ID ${dto.emissionId} não encontrada`);
      }
    }

    // Validar se o usuário existe
    const userExists = await this.usersRepository.findOne({ where: { id: userId } });
    if (!userExists) {
      throw new BadRequestException(`Usuário com ID ${userId} não encontrado`);
    }

    // Cria o objeto request
    const request = new Requests();
    
    // Mapeia os campos básicos
    request.workingDays = dto.workingDays;
    request.description = dto.description ?? null;
    request.phase = dto.phase ?? null;
    request.classification = dto.classification ?? null;
    request.carbody = dto.carbody ?? null;
    request.local = dto.local ?? null;
    request.destructive = dto.destructive ?? null;
    request.simulacaoVirtual = dto.simulacaoVirtual ?? false;
    request.simulacaoFisica = dto.simulacaoFisica ?? false;
    request.testeBancada = dto.testeBancada ?? false;
    request.createdAt = new Date();
    request.updatedAt = new Date();

    // Mapeia os relacionamentos usando apenas os IDs
    request.test = { id: dto.testId } as Tests;
    request.project = { id: dto.projectId } as Projects;
    if (dto.carId) {
      request.car = { id: dto.carId } as Cars;
    }
    if (dto.engineId) {
      request.engine = { id: dto.engineId } as Engines;
    }
    if (dto.displacementId) {
      request.displacement = { id: dto.displacementId } as Displacements;
    }
    if (dto.powerId) {
      request.power = { id: dto.powerId } as Powers;
    }
    if (dto.exchangeId) {
      request.exchange = { id: dto.exchangeId } as Exchanges;
    }
    if (dto.emissionId) {
      request.emission = { id: dto.emissionId } as Emissions;
    }
    request.user = { id: userId } as Users;

    return this.requestsRepository.save(request);
  }

  async update(id: number, dto: UpdateRequestDto, userId: number): Promise<Requests> {
    const request = await this.findById(id);
    
    // Prepara o objeto para atualização
    const updateData: any = {
      id: request.id,
      updatedAt: new Date()
    };
    
    // Atualiza campos básicos
    if (dto.workingDays !== undefined) updateData.workingDays = dto.workingDays;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.phase !== undefined) updateData.phase = dto.phase;
    if (dto.classification !== undefined) updateData.classification = dto.classification;
    if (dto.carbody !== undefined) updateData.carbody = dto.carbody;
    if (dto.local !== undefined) updateData.local = dto.local;
    if (dto.destructive !== undefined) updateData.destructive = dto.destructive;
    if (dto.simulacaoVirtual !== undefined) updateData.simulacaoVirtual = dto.simulacaoVirtual;
    if (dto.simulacaoFisica !== undefined) updateData.simulacaoFisica = dto.simulacaoFisica;
    if (dto.testeBancada !== undefined) updateData.testeBancada = dto.testeBancada;
    
    // Atualiza relacionamentos se fornecidos
    if (dto.testId !== undefined) {
      updateData.test = dto.testId ? { id: dto.testId } : null;
    }
    if (dto.projectId !== undefined) {
      updateData.project = dto.projectId ? { id: dto.projectId } : null;
    }
    if (dto.carId !== undefined) {
      updateData.car = dto.carId ? { id: dto.carId } : null;
    }
    if (dto.engineId !== undefined) {
      updateData.engine = dto.engineId ? { id: dto.engineId } : null;
    }
    if (dto.displacementId !== undefined) {
      updateData.displacement = dto.displacementId ? { id: dto.displacementId } : null;
    }
    if (dto.powerId !== undefined) {
      updateData.power = dto.powerId ? { id: dto.powerId } : null;
    }
    if (dto.exchangeId !== undefined) {
      updateData.exchange = dto.exchangeId ? { id: dto.exchangeId } : null;
    }
    if (dto.emissionId !== undefined) {
      updateData.emission = dto.emissionId ? { id: dto.emissionId } : null;
    }
    updateData.user = { id: userId };
    
    await this.requestsRepository.save(updateData);
    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    const request = await this.findById(id);
    await this.requestsRepository.remove(request);
  }

  async findByUserId(userId: number): Promise<Requests[]> {
    return this.requestsRepository.find({
      where: { user: { id: userId } },
      relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
    });
  }

  async findByProjectId(projectId: number): Promise<Requests[]> {
    return this.requestsRepository.find({
      where: { project: { id: projectId } },
      relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
    });
  }
}
