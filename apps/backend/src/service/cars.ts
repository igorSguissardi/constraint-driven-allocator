import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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
}
