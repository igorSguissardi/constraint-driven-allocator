/**
 * @module CarsService
 * @description
 * Serviço responsável pelo gerenciamento de veículos no sistema.
 * Implementa a lógica de negócio para CRUD de carros e suas associações
 * com projetos, motores, testes e outros componentes. Inclui operações
 * em lote e gerenciamento de transações para otimização de performance.
 */

/**
 * @class CarsService
 * @description
 * Implementa os serviços relacionados a veículos.
 * Funcionalidades:
 * - Criação individual e em lote de veículos
 * - Atualização de dados e relacionamentos
 * - Busca por diferentes critérios
 * - Remoção de veículos
 * - Gerenciamento de testes associados
 * - Validações de integridade
 * 
 * @property {Repository<Cars>} carsRepository - Repositório de carros
 * @property {Repository<TestsCar>} testsCarRepository - Repositório de relação carro-teste
 * @property {DataSource} dataSource - Fonte de dados para transações
 */

import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';
import { Cars } from '../models/entities/Cars';
import { Displacements } from '../models/entities/Displacements';
import { Emissions } from '../models/entities/Emissions';
import { Engines } from '../models/entities/Engines';
import { Exchanges } from '../models/entities/Exchanges';
import { Powers } from '../models/entities/Powers';
import { Projects } from '../models/entities/Projects';
import { Tests } from '../models/entities/Tests';
import { TestsCar } from '../models/entities/TestsCar';
import { CreateCarDto, UpdateCarDto } from '../dto/car.dto';
import { CreateMultipleCarsDto } from '../dto/multiple-cars.dto';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(Cars)
    private readonly carsRepository: Repository<Cars>,
    @InjectRepository(TestsCar)
    private readonly testsCarRepository: Repository<TestsCar>,
    @InjectRepository(Tests)
    private readonly testsRepository: Repository<Tests>,
    @InjectRepository(Displacements)
    private readonly displacementsRepository: Repository<Displacements>,
    @InjectRepository(Emissions)
    private readonly emissionsRepository: Repository<Emissions>,
    @InjectRepository(Engines)
    private readonly enginesRepository: Repository<Engines>,
    @InjectRepository(Exchanges)
    private readonly exchangesRepository: Repository<Exchanges>,
    @InjectRepository(Powers)
    private readonly powersRepository: Repository<Powers>,
    @InjectRepository(Projects)
    private readonly projectsRepository: Repository<Projects>,
    private dataSource: DataSource,
  ) {}

  findAll() {
    return this.carsRepository.find({ 
      relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test'] 
    });
  }

  findById(id: number) {
    return this.carsRepository.findOne({ 
      where: { id }, 
      relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test'] 
    });
  }

  async findByProjectId(projectId: number) {
    // Verifica se o projeto existe
    const projectExists = await this.projectsRepository.findOne({ where: { id: projectId } });
    if (!projectExists) {
      throw new BadRequestException(`Projeto com ID ${projectId} não encontrado`);
    }

    return this.carsRepository.find({ 
      where: { project: { id: projectId } }, 
      relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test'] 
    });
  }

  async create(dto: CreateCarDto) {
    // Validações dos relacionamentos
    const displacementExists = await this.displacementsRepository.findOne({ where: { id: dto.displacementId } });
    if (!displacementExists) {
      throw new BadRequestException(`Cilindrada com ID ${dto.displacementId} não encontrada`);
    }

    const emissionExists = await this.emissionsRepository.findOne({ where: { id: dto.emissionId } });
    if (!emissionExists) {
      throw new BadRequestException(`Emissão com ID ${dto.emissionId} não encontrada`);
    }

    const engineExists = await this.enginesRepository.findOne({ where: { id: dto.engineId } });
    if (!engineExists) {
      throw new BadRequestException(`Motor com ID ${dto.engineId} não encontrado`);
    }

    const exchangeExists = await this.exchangesRepository.findOne({ where: { id: dto.exchangeId } });
    if (!exchangeExists) {
      throw new BadRequestException(`Câmbio com ID ${dto.exchangeId} não encontrado`);
    }

    const powerExists = await this.powersRepository.findOne({ where: { id: dto.powerId } });
    if (!powerExists) {
      throw new BadRequestException(`Potência com ID ${dto.powerId} não encontrada`);
    }

    const projectExists = await this.projectsRepository.findOne({ where: { id: dto.projectId } });
    if (!projectExists) {
      throw new BadRequestException(`Projeto com ID ${dto.projectId} não encontrado`);
    }

    // Valida os testes se fornecidos
    if (dto.testIds && dto.testIds.length > 0) {
      for (const testId of dto.testIds) {
        const testExists = await this.testsRepository.findOne({ where: { id: testId } });
        if (!testExists) {
          throw new BadRequestException(`Teste com ID ${testId} não encontrado`);
        }
      }
    }

    // Cria o objeto car
    const car = new Cars();
    car.phase = dto.phase ?? null;
    car.classification = dto.classification ?? null;
    car.qtd = dto.qtd ?? null;
    car.createdAt = new Date();
    car.displacement = { id: dto.displacementId } as Displacements;
    car.emission = { id: dto.emissionId } as Emissions;
    car.engine = { id: dto.engineId } as Engines;
    car.exchange = { id: dto.exchangeId } as Exchanges;
    car.power = { id: dto.powerId } as Powers;
    car.project = { id: dto.projectId } as Projects;

    const savedCar = await this.carsRepository.save(car);

    // Cria os relacionamentos com testes se fornecidos
    if (dto.testIds && dto.testIds.length > 0) {
      for (const testId of dto.testIds) {
        const testCar = new TestsCar();
        testCar.car = savedCar;
        testCar.test = { id: testId } as Tests;
        await this.testsCarRepository.save(testCar);
      }
    }

    // Retorna o carro com todos os relacionamentos carregados
    return this.findById(savedCar.id);
  }

  async update(id: number, dto: UpdateCarDto) {
    const car = await this.carsRepository.findOne({ where: { id } });
    if (!car) return null;

    // Valida os testes se fornecidos
    if (dto.testIds && dto.testIds.length > 0) {
      for (const testId of dto.testIds) {
        const testExists = await this.testsRepository.findOne({ where: { id: testId } });
        if (!testExists) {
          throw new BadRequestException(`Teste com ID ${testId} não encontrado`);
        }
      }
    }

    // Atualiza os campos básicos
    if (dto.phase !== undefined) car.phase = dto.phase;
    if (dto.classification !== undefined) car.classification = dto.classification;
    if (dto.qtd !== undefined) car.qtd = dto.qtd;

    // Atualiza os relacionamentos
    if (dto.displacementId !== undefined && dto.displacementId) {
      car.displacement = { id: dto.displacementId } as Displacements;
    }
    if (dto.emissionId !== undefined && dto.emissionId) {
      car.emission = { id: dto.emissionId } as Emissions;
    }
    if (dto.engineId !== undefined && dto.engineId) {
      car.engine = { id: dto.engineId } as Engines;
    }
    if (dto.exchangeId !== undefined && dto.exchangeId) {
      car.exchange = { id: dto.exchangeId } as Exchanges;
    }
    if (dto.powerId !== undefined && dto.powerId) {
      car.power = { id: dto.powerId } as Powers;
    }
    if (dto.projectId !== undefined && dto.projectId) {
      car.project = { id: dto.projectId } as Projects;
    }

    const updatedCar = await this.carsRepository.save(car);

    // Atualiza os relacionamentos com testes se fornecidos
    if (dto.testIds !== undefined) {
      // Remove todos os relacionamentos existentes
      await this.testsCarRepository.delete({ car: { id: car.id } });

      // Cria os novos relacionamentos se há testes
      if (dto.testIds.length > 0) {
        for (const testId of dto.testIds) {
          const testCar = new TestsCar();
          testCar.car = updatedCar;
          testCar.test = { id: testId } as Tests;
          await this.testsCarRepository.save(testCar);
        }
      }
    }

    // Retorna o carro com todos os relacionamentos carregados
    return this.findById(updatedCar.id);
  }

  async remove(id: number) {
    const car = await this.carsRepository.findOne({ where: { id } });
    if (!car) return null;
    await this.carsRepository.remove(car);
    return { message: 'Carro removido com sucesso' };
  }

  async findTestsByCarId(carId: number) {
    const testsCar = await this.testsCarRepository.find({ where: { car: { id: carId } }, relations: ['test'] });
    return testsCar.map(tc => tc.test);
  }

  /**
   * Cria múltiplos carros em uma única transação para melhor performance
   * @param dto DTO contendo array de carros a serem criados
   * @returns Array de carros criados com seus relacionamentos
   */
  async createMultiple(dto: CreateMultipleCarsDto) {
    // Inicia uma transação para garantir atomicidade
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Coleta todos os IDs de relacionamentos para validação em lote
      const allDisplacementIds = new Set<number>();
      const allEmissionIds = new Set<number>();
      const allEngineIds = new Set<number>();
      const allExchangeIds = new Set<number>();
      const allPowerIds = new Set<number>();
      const allProjectIds = new Set<number>();
      const allTestIds = new Set<number>();

      // Coleta todos os IDs únicos para validação em lote
      for (const car of dto.cars) {
        allDisplacementIds.add(car.displacementId);
        allEmissionIds.add(car.emissionId);
        allEngineIds.add(car.engineId);
        allExchangeIds.add(car.exchangeId);
        allPowerIds.add(car.powerId);
        allProjectIds.add(car.projectId);
        
        if (car.testIds && car.testIds.length > 0) {
          car.testIds.forEach(testId => allTestIds.add(testId));
        }
      }

      // Validações em lote para reduzir consultas ao banco
      const displacements = await this.displacementsRepository.find({ 
        where: { id: In(Array.from(allDisplacementIds)) } 
      });
      if (displacements.length !== allDisplacementIds.size) {
        throw new BadRequestException('Uma ou mais cilindradas não foram encontradas');
      }

      const emissions = await this.emissionsRepository.find({ 
        where: { id: In(Array.from(allEmissionIds)) } 
      });
      if (emissions.length !== allEmissionIds.size) {
        throw new BadRequestException('Uma ou mais emissões não foram encontradas');
      }

      const engines = await this.enginesRepository.find({ 
        where: { id: In(Array.from(allEngineIds)) } 
      });
      if (engines.length !== allEngineIds.size) {
        throw new BadRequestException('Um ou mais motores não foram encontrados');
      }

      const exchanges = await this.exchangesRepository.find({ 
        where: { id: In(Array.from(allExchangeIds)) } 
      });
      if (exchanges.length !== allExchangeIds.size) {
        throw new BadRequestException('Um ou mais câmbios não foram encontrados');
      }

      const powers = await this.powersRepository.find({ 
        where: { id: In(Array.from(allPowerIds)) } 
      });
      if (powers.length !== allPowerIds.size) {
        throw new BadRequestException('Uma ou mais potências não foram encontradas');
      }

      const projects = await this.projectsRepository.find({ 
        where: { id: In(Array.from(allProjectIds)) } 
      });
      if (projects.length !== allProjectIds.size) {
        throw new BadRequestException('Um ou mais projetos não foram encontrados');
      }

      if (allTestIds.size > 0) {
        const tests = await this.testsRepository.find({ 
          where: { id: In(Array.from(allTestIds)) } 
        });
        if (tests.length !== allTestIds.size) {
          throw new BadRequestException('Um ou mais testes não foram encontrados');
        }
      }

      // Criar todos os carros e suas relações
      const createdCars: Cars[] = [];
      const carsTestsRelations: { car: Cars; testIds: number[] }[] = [];

      // Preparar objetos de carros para inserção em lote
      for (const carDto of dto.cars) {
        const car = new Cars();
        car.phase = carDto.phase ?? null;
        car.classification = carDto.classification ?? null;
        car.qtd = carDto.qtd ?? null;
        car.createdAt = new Date();
        car.displacement = { id: carDto.displacementId } as Displacements;
        car.emission = { id: carDto.emissionId } as Emissions;
        car.engine = { id: carDto.engineId } as Engines;
        car.exchange = { id: carDto.exchangeId } as Exchanges;
        car.power = { id: carDto.powerId } as Powers;
        car.project = { id: carDto.projectId } as Projects;

        const savedCar = await queryRunner.manager.save(Cars, car);
        createdCars.push(savedCar);

        // Armazenar relações de testes para processamento em lote depois
        if (carDto.testIds && carDto.testIds.length > 0) {
          carsTestsRelations.push({
            car: savedCar,
            testIds: carDto.testIds
          });
        }
      }

      // Criar relações de testes em lote para melhor performance
      const testCarEntities: TestsCar[] = [];
      for (const relation of carsTestsRelations) {
        for (const testId of relation.testIds) {
          const testCar = new TestsCar();
          testCar.car = relation.car;
          testCar.test = { id: testId } as Tests;
          testCarEntities.push(testCar);
        }
      }

      if (testCarEntities.length > 0) {
        await queryRunner.manager.save(TestsCar, testCarEntities);
      }

      // Commit da transação
      await queryRunner.commitTransaction();

      // Retornar os carros criados com seus relacionamentos
      return this.carsRepository.find({
        where: { id: In(createdCars.map(car => car.id)) },
        relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test']
      });
    } catch (error) {
      // Rollback em caso de erro
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      // Liberar o queryRunner
      await queryRunner.release();
    }
  }
}
