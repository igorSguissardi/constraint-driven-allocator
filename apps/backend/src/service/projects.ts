/**
 * @module ProjectsService
 * @description
 * Serviço responsável pelo gerenciamento de projetos no sistema.
 * Implementa a lógica de negócio para CRUD de projetos e suas
 * associações com motores, cilindradas, potências, câmbios,
 * emissões e veículos. Gerencia transações complexas e
 * relacionamentos múltiplos entre entidades.
 */

/**
 * @class ProjectsService
 * @description
 * Implementa os serviços relacionados a projetos.
 * Funcionalidades:
 * - Criação de novos projetos
 * - Atualização de dados e relacionamentos
 * - Busca com critérios complexos
 * - Remoção de projetos
 * - Gerenciamento de restrições
 * - Controle transacional
 * - Validação de integridade
 * 
 * @property {Repository<Projects>} projectsRepository - Repositório principal
 * @property {DataSource} dataSource - Fonte de dados para transações
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Projects } from '../models/entities/Projects';
import { ProjectsEngines } from '../models/entities/ProjectsEngines';
import { ProjectsDisplacements } from '../models/entities/ProjectsDisplacements';
import { ProjectsPowers } from '../models/entities/ProjectsPowers';
import { ProjectsExchanges } from '../models/entities/ProjectsExchanges';
import { ProjectsEmissions } from '../models/entities/ProjectsEmissions';
import { CreateProjectDto, UpdateProjectDto } from '../dto/project.dto';

export interface ProjectConstraintItem {
  id: number;
  name: string | null;
  status: boolean | null;
}

export interface ProjectConstraints {
  engines: ProjectConstraintItem[];
  displacements: ProjectConstraintItem[];
  powers: ProjectConstraintItem[];
  exchanges: ProjectConstraintItem[];
  emissions: ProjectConstraintItem[];
}

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Projects)
    private projectsRepository: Repository<Projects>,
    @InjectRepository(ProjectsEngines)
    private projectsEnginesRepository: Repository<ProjectsEngines>,
    @InjectRepository(ProjectsDisplacements)
    private projectsDisplacementsRepository: Repository<ProjectsDisplacements>,
    @InjectRepository(ProjectsPowers)
    private projectsPowersRepository: Repository<ProjectsPowers>,
    @InjectRepository(ProjectsExchanges)
    private projectsExchangesRepository: Repository<ProjectsExchanges>,
    @InjectRepository(ProjectsEmissions)
    private projectsEmissionsRepository: Repository<ProjectsEmissions>,
    private dataSource: DataSource,
  ) {}

  async findAll(): Promise<Projects[]> {
    return this.projectsRepository.find({
      relations: [
        'user',
        'projectsEngines.engine',
        'projectsDisplacements.displacement',
        'projectsPowers.power',
        'projectsExchanges.exchange',
        'projectsEmissions.emission'
      ]
    });
  }

  async findById(id: number): Promise<Projects> {
    const project = await this.projectsRepository.findOne({
      where: { id },
      relations: [
        'user',
        'projectsEngines.engine',
        'projectsDisplacements.displacement',
        'projectsPowers.power',
        'projectsExchanges.exchange',
        'projectsEmissions.emission',
        'cars',
        'requests'
      ]
    });
    
    if (!project) {
      throw new NotFoundException(`Projeto com ID ${id} não encontrado`);
    }
    
    // Converter o campo phasesTime de string para array de números
    if (project.phasesTime) {
      try {
        project['phasesTimeArray'] = JSON.parse(project.phasesTime);
      } catch (e) {
        project['phasesTimeArray'] = [];
      }
    }
    
    return project;
  }

  async create(projectDto: CreateProjectDto, userId: number): Promise<Projects> {
    if (!projectDto.name) {
      throw new BadRequestException('Nome do projeto é obrigatório');
    }
    
    if (!projectDto.model) {
      throw new BadRequestException('Modelo do projeto é obrigatório');
    }
    
    // Iniciar uma transação
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    
    try {
      const project = this.projectsRepository.create({
        name: projectDto.name,
        model: projectDto.model,
        startInvestigationTime: projectDto.startInvestigationTime ? new Date(projectDto.startInvestigationTime) : null,
        endInvestigationTime: projectDto.endInvestigationTime ? new Date(projectDto.endInvestigationTime) : null,
        phasesTime: JSON.stringify(projectDto.phasesTime),
        status: projectDto.status !== undefined ? projectDto.status : true,
        local: projectDto.local,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      
      if (userId) {
        project.user = { id: userId } as any;
      }
      
      // Salvar projeto
      const savedProject = await queryRunner.manager.save(project);
      
      // Processar relações
      if (projectDto.engines && projectDto.engines.length > 0) {
        for (const engine of projectDto.engines) {
          const projectEngine = this.projectsEnginesRepository.create({
            engine: { id: engine.id } as any,
            project: savedProject,
          });
          await queryRunner.manager.save(projectEngine);
        }
      }
      
      if (projectDto.displacements && projectDto.displacements.length > 0) {
        for (const displacement of projectDto.displacements) {
          const projectDisplacement = this.projectsDisplacementsRepository.create({
            displacement: { id: displacement.id } as any,
            project: savedProject,
          });
          await queryRunner.manager.save(projectDisplacement);
        }
      }
      
      if (projectDto.powers && projectDto.powers.length > 0) {
        for (const power of projectDto.powers) {
          const projectPower = this.projectsPowersRepository.create({
            power: { id: power.id } as any,
            project: savedProject,
          });
          await queryRunner.manager.save(projectPower);
        }
      }
      
      if (projectDto.exchanges && projectDto.exchanges.length > 0) {
        for (const exchange of projectDto.exchanges) {
          const projectExchange = this.projectsExchangesRepository.create({
            exchange: { id: exchange.id } as any,
            project: savedProject,
          });
          await queryRunner.manager.save(projectExchange);
        }
      }
      
      if (projectDto.emissions && projectDto.emissions.length > 0) {
        for (const emission of projectDto.emissions) {
          const projectEmission = this.projectsEmissionsRepository.create({
            emission: { id: emission.id } as any,
            project: savedProject,
          });
          await queryRunner.manager.save(projectEmission);
        }
      }
      
      // Commit da transação
      await queryRunner.commitTransaction();
      
      // Retornar projeto completo
      return this.findById(savedProject.id);
    } catch (error) {
      // Rollback em caso de erro
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      // Liberação do queryRunner
      await queryRunner.release();
    }
  }

  async update(id: number, projectDto: UpdateProjectDto, userId?: number): Promise<Projects> {
    // Verificar se o projeto existe
    const project = await this.findById(id);
    
    // Iniciar uma transação
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    
    try {
      // Atualizar dados básicos do projeto
      if (projectDto.name !== undefined) project.name = projectDto.name;
      if (projectDto.model !== undefined) project.model = projectDto.model;
      if (projectDto.startInvestigationTime !== undefined) project.startInvestigationTime = new Date(projectDto.startInvestigationTime);
      if (projectDto.endInvestigationTime !== undefined) project.endInvestigationTime = new Date(projectDto.endInvestigationTime);
      if (projectDto.phasesTime !== undefined) project.phasesTime = JSON.stringify(projectDto.phasesTime);
      if (projectDto.status !== undefined) project.status = projectDto.status;
      if (projectDto.local !== undefined) project.local = projectDto.local;
      if (userId !== undefined) project.user = { id: userId } as any;
      
      project.updatedAt = new Date();
      
      // Salvar projeto atualizado
      await queryRunner.manager.save(project);
      
      // Atualizar relações de motores
      if (projectDto.engines !== undefined) {
        // Remover relações antigas
        await queryRunner.manager.delete(ProjectsEngines, { project: { id } });
        
        // Adicionar novas relações
        for (const engine of projectDto.engines) {
          const projectEngine = this.projectsEnginesRepository.create({
            engine: { id: engine.id } as any,
            project: { id } as any,
          });
          await queryRunner.manager.save(projectEngine);
        }
      }
      
      // Atualizar relações de cilindradas
      if (projectDto.displacements !== undefined) {
        // Remover relações antigas
        await queryRunner.manager.delete(ProjectsDisplacements, { project: { id } });
        
        // Adicionar novas relações
        for (const displacement of projectDto.displacements) {
          const projectDisplacement = this.projectsDisplacementsRepository.create({
            displacement: { id: displacement.id } as any,
            project: { id } as any,
          });
          await queryRunner.manager.save(projectDisplacement);
        }
      }
      
      // Atualizar relações de potências
      if (projectDto.powers !== undefined) {
        // Remover relações antigas
        await queryRunner.manager.delete(ProjectsPowers, { project: { id } });
        
        // Adicionar novas relações
        for (const power of projectDto.powers) {
          const projectPower = this.projectsPowersRepository.create({
            power: { id: power.id } as any,
            project: { id } as any,
          });
          await queryRunner.manager.save(projectPower);
        }
      }
      
      // Atualizar relações de câmbios
      if (projectDto.exchanges !== undefined) {
        // Remover relações antigas
        await queryRunner.manager.delete(ProjectsExchanges, { project: { id } });
        
        // Adicionar novas relações
        for (const exchange of projectDto.exchanges) {
          const projectExchange = this.projectsExchangesRepository.create({
            exchange: { id: exchange.id } as any,
            project: { id } as any,
          });
          await queryRunner.manager.save(projectExchange);
        }
      }
      
      // Atualizar relações de emissões
      if (projectDto.emissions !== undefined) {
        // Remover relações antigas
        await queryRunner.manager.delete(ProjectsEmissions, { project: { id } });
        
        // Adicionar novas relações
        for (const emission of projectDto.emissions) {
          const projectEmission = this.projectsEmissionsRepository.create({
            emission: { id: emission.id } as any,
            project: { id } as any,
          });
          await queryRunner.manager.save(projectEmission);
        }
      }
      
      // Commit da transação
      await queryRunner.commitTransaction();
      
      // Retornar projeto atualizado
      return this.findById(id);
    } catch (error) {
      // Rollback em caso de erro
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      // Liberação do queryRunner
      await queryRunner.release();
    }
  }

  async delete(id: number): Promise<void> {
    const project = await this.findById(id);
    
    // Iniciar uma transação
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    
    try {
      // Remover todas as relações
      await queryRunner.manager.delete(ProjectsEngines, { project: { id } });
      await queryRunner.manager.delete(ProjectsDisplacements, { project: { id } });
      await queryRunner.manager.delete(ProjectsPowers, { project: { id } });
      await queryRunner.manager.delete(ProjectsExchanges, { project: { id } });
      await queryRunner.manager.delete(ProjectsEmissions, { project: { id } });
      
      // Remover o projeto
      await queryRunner.manager.remove(project);
      
      // Commit da transação
      await queryRunner.commitTransaction();
    } catch (error) {
      // Rollback em caso de erro
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      // Liberação do queryRunner
      await queryRunner.release();
    }
  }

  /**
   * Obtém as restrições de um projeto específico.
   * @param id - ID do projeto
   * @returns Um objeto contendo as restrições do projeto por tipo (engines, displacements, powers, exchanges, emissions)
   */
  async getProjectConstraints(id: number): Promise<ProjectConstraints> {
    const project = await this.findById(id);
    
    // Preparar objeto de resposta
    const constraints: ProjectConstraints = {
      engines: [],
      displacements: [],
      powers: [],
      exchanges: [],
      emissions: []
    };
    
    // Mapear engines (motores)
    if (project.projectsEngines && project.projectsEngines.length > 0) {
      constraints.engines = project.projectsEngines.map(pe => ({
        id: pe.engine.id,
        name: pe.engine.name,
        status: pe.engine.status
      }));
    }
    
    // Mapear displacements (cilindradas)
    if (project.projectsDisplacements && project.projectsDisplacements.length > 0) {
      constraints.displacements = project.projectsDisplacements.map(pd => ({
        id: pd.displacement.id,
        name: pd.displacement.name,
        status: pd.displacement.status
      }));
    }
    
    // Mapear powers (potências)
    if (project.projectsPowers && project.projectsPowers.length > 0) {
      constraints.powers = project.projectsPowers.map(pp => ({
        id: pp.power.id,
        name: pp.power.name,
        status: pp.power.status
      }));
    }
    
    // Mapear exchanges (câmbios)
    if (project.projectsExchanges && project.projectsExchanges.length > 0) {
      constraints.exchanges = project.projectsExchanges.map(pe => ({
        id: pe.exchange.id,
        name: pe.exchange.name,
        status: pe.exchange.status
      }));
    }
    
    // Mapear emissions (emissões)
    if (project.projectsEmissions && project.projectsEmissions.length > 0) {
      constraints.emissions = project.projectsEmissions.map(pe => ({
        id: pe.emission.id,
        name: pe.emission.name,
        status: pe.emission.status
      }));
    }
    
    return constraints;
  }
}
