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
 * - Gerenciamento de demandas associadas
 * - Validações de integridade
 * 
 * @property {Repository<Cars>} carsRepository - Repositório de carros
 * @property {DataSource} dataSource - Fonte de dados para transações
 */

import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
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
import { Requests } from '../models/entities/Requests';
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
    @InjectRepository(Requests)
    private readonly requestsRepository: Repository<Requests>,
    private dataSource: DataSource,
  ) {}

  findAll() {
    return this.carsRepository.find({ 
      relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test'] 
    });
  }

  findById(id: number) {
    return this.carsRepository.findOne({ 
      where: { id }, 
      relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test'] 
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
      relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test'] 
    });
  }

  async create(dto: CreateCarDto) {
    // Console log dos testIds (que na verdade são request IDs)
    console.log('testIds recebidos na criação (são request IDs):', dto.testIds);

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

    // Valida as requests se fornecidas (mudança: validar requests em vez de tests)
    if (dto.testIds && dto.testIds.length > 0) {
      console.log('Validando requests com IDs:', dto.testIds);
      for (const requestId of dto.testIds) {
        const requestExists = await this.requestsRepository.findOne({ where: { id: requestId } });
        if (!requestExists) {
          throw new BadRequestException(`Request com ID ${requestId} não encontrada`);
        }
        console.log(`Request ${requestId} validada com sucesso`);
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

    // Atualiza as requests com o car_id se testIds foram fornecidos
    if (dto.testIds && dto.testIds.length > 0) {
      console.log('Associando requests ao carro:', dto.testIds);
      for (const requestId of dto.testIds) {
        try {
          const request = await this.requestsRepository.findOne({ 
            where: { id: requestId } 
          });
          if (request) {
            request.car = savedCar;
            await this.requestsRepository.save(request);
            console.log(`Request ${requestId} associada ao carro ${savedCar.id}`);
          } else {
            console.log(`Request ${requestId} não encontrada`);
          }
        } catch (error) {
          console.error(`Erro ao associar request ${requestId} ao carro ${savedCar.id}:`, error);
        }
      }
    }

    // Retorna o carro com todos os relacionamentos carregados
    return this.findById(savedCar.id);
  }

  async update(id: number, dto: UpdateCarDto) {
    // Console log dos testIds (que na verdade são request IDs)
    console.log('testIds recebidos na atualização (são request IDs):', dto.testIds);

    const car = await this.carsRepository.findOne({ where: { id } });
    if (!car) return null;

    // Valida as requests se fornecidas (mudança: validar requests em vez de tests)
    if (dto.testIds && dto.testIds.length > 0) {
      console.log('Validando requests com IDs:', dto.testIds);
      for (const requestId of dto.testIds) {
        const requestExists = await this.requestsRepository.findOne({ where: { id: requestId } });
        if (!requestExists) {
          throw new BadRequestException(`Request com ID ${requestId} não encontrada`);
        }
        console.log(`Request ${requestId} validada com sucesso`);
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

    // Atualiza os relacionamentos com requests se testIds foram fornecidos
    if (dto.testIds !== undefined) {
      console.log('Atualizando associações de requests:', dto.testIds);
      // Remove associações existentes - define car como null para todas as requests deste carro
      await this.requestsRepository.update(
        { car: { id: car.id } },
        { car: null as any }
      );
      console.log(`Removidas associações existentes para o carro ${car.id}`);

      // Cria as novas associações se há testIds
      if (dto.testIds.length > 0) {
        for (const requestId of dto.testIds) {
          try {
            const request = await this.requestsRepository.findOne({ 
              where: { id: requestId } 
            });
            if (request) {
              request.car = updatedCar;
              await this.requestsRepository.save(request);
              console.log(`Request ${requestId} reasociada ao carro ${updatedCar.id}`);
            } else {
              console.log(`Request ${requestId} não encontrada`);
            }
          } catch (error) {
            console.error(`Erro ao reasociar request ${requestId} ao carro ${updatedCar.id}:`, error);
          }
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
    // Modified to return empty array since the tests_car table doesn't exist
    return [];
    /*
    const testsCar = await this.testsCarRepository.find({ where: { car: { id: carId } }, relations: ['test'] });
    return testsCar.map(tc => tc.test);
    */
  }

  /**
   * Busca todos os requests associados a um carro específico
   * @param carId ID do carro
   * @returns Array de requests associados ao carro
   */
  async findRequestsByCarId(carId: number) {
    const car = await this.carsRepository.findOne({ where: { id: carId } });
    if (!car) {
      throw new NotFoundException(`Carro com ID ${carId} não encontrado`);
    }

    return this.requestsRepository.find({
      where: { car: { id: carId } },
      relations: ['test', 'project', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user']
    });
  }

  /**
   * Desacopla uma demanda de teste de um carro
   * @param carId ID do carro
   * @param requestId ID da demanda de teste
   * @returns Mensagem de sucesso
   */
  async uncoupleRequestFromCar(carId: number, requestId: number) {
    // Verifica se o carro existe
    const car = await this.carsRepository.findOne({ where: { id: carId } });
    if (!car) {
      throw new NotFoundException(`Carro com ID ${carId} não encontrado`);
    }

    // Verifica se a demanda existe e está associada ao carro
    const request = await this.requestsRepository.findOne({ 
      where: { id: requestId, car: { id: carId } },
      relations: ['car']
    });
    if (!request) {
      throw new NotFoundException(`Demanda de teste com ID ${requestId} não encontrada ou não está associada ao carro ${carId}`);
    }

    // Remove a associação definindo car como null/undefined
    // Use undefined em vez de null para compatibilidade com TypeScript
    request.car = null;
    await this.requestsRepository.save(request);

    return { 
      message: `Demanda de teste ${requestId} desacoplada do carro ${carId} com sucesso` 
    };
  }

  /**
   * Acopla uma demanda de teste de um carro
   * @param carId ID do carro
   * @param requestId ID da demanda de teste
   * @returns Mensagem de sucesso
   */
  async coupleRequestFromCar(carId: number, requestId: number) {
    // Verifica se o carro existe
    const car = await this.carsRepository.findOne({ where: { id: carId } });
    if (!car) {
      throw new NotFoundException(`Carro com ID ${carId} não encontrado`);
    }

    // Verifica se a demanda existe e está associada ao carro
    const request = await this.requestsRepository.findOne({ 
      where: { id: requestId }
    });
    if (!request) {
      throw new NotFoundException(`Demanda de teste com ID ${requestId}`);
    }

    // Remove a associação definindo car como null/undefined
    // Use undefined em vez de null para compatibilidade com TypeScript
    request.car = car;
    await this.requestsRepository.save(request);

    return { 
      message: `Demanda de teste ${requestId} desacoplada do carro ${carId} com sucesso` 
    };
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

      // Validar requests em vez de tests no createMultiple
      if (allTestIds.size > 0) {
        console.log('Validando requests em lote:', Array.from(allTestIds));
        const requests = await this.requestsRepository.find({ 
          where: { id: In(Array.from(allTestIds)) } 
        });
        if (requests.length !== allTestIds.size) {
          throw new BadRequestException('Uma ou mais requests não foram encontradas');
        }
        console.log(`${requests.length} requests validadas com sucesso em lote`);
      }

      // Criar todos os carros e suas relações
      const createdCars: Cars[] = [];

      // Preparar objetos de carros para inserção em lote
      for (const carDto of dto.cars) {
        // Console log dos testIds para cada carro (que são request IDs)
        console.log('testIds recebidos para carro em lote (são request IDs):', carDto.testIds);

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

        // Alocar requests ao carro (se fornecidas)
        if (carDto.testIds && carDto.testIds.length > 0) {            
          console.log(`Associando ${carDto.testIds.length} requests ao carro ${savedCar.id}:`, carDto.testIds);
          for (const requestId of carDto.testIds) {
            try {
              // Buscar a request e atualizar o car_id
              const request = await this.requestsRepository.findOne({ 
                where: { id: requestId } 
              });
              if (request) {
                request.car = savedCar;
                await queryRunner.manager.save(Requests, request);
                console.log(`Request ${requestId} associada ao carro ${savedCar.id} em lote`);
              } else {
                console.log(`Request ${requestId} não encontrada em lote`);
              }
            } catch (error) {
              console.error(`Erro ao alocar request ${requestId} ao carro ${savedCar.id}:`, error);
            }
          }
        }
      }

    // Commit da transação
    await queryRunner.commitTransaction();

    // Retornar os carros criados com seus relacionamentos
    return this.carsRepository.find({
      where: { id: In(createdCars.map(car => car.id)) },
      relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test']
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
