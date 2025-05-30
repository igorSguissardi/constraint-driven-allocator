"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Cars_1 = require("../models/entities/Cars");
const Displacements_1 = require("../models/entities/Displacements");
const Emissions_1 = require("../models/entities/Emissions");
const Engines_1 = require("../models/entities/Engines");
const Exchanges_1 = require("../models/entities/Exchanges");
const Powers_1 = require("../models/entities/Powers");
const Projects_1 = require("../models/entities/Projects");
const Tests_1 = require("../models/entities/Tests");
const TestsCar_1 = require("../models/entities/TestsCar");
let CarsService = class CarsService {
    carsRepository;
    testsCarRepository;
    testsRepository;
    displacementsRepository;
    emissionsRepository;
    enginesRepository;
    exchangesRepository;
    powersRepository;
    projectsRepository;
    dataSource;
    constructor(carsRepository, testsCarRepository, testsRepository, displacementsRepository, emissionsRepository, enginesRepository, exchangesRepository, powersRepository, projectsRepository, dataSource) {
        this.carsRepository = carsRepository;
        this.testsCarRepository = testsCarRepository;
        this.testsRepository = testsRepository;
        this.displacementsRepository = displacementsRepository;
        this.emissionsRepository = emissionsRepository;
        this.enginesRepository = enginesRepository;
        this.exchangesRepository = exchangesRepository;
        this.powersRepository = powersRepository;
        this.projectsRepository = projectsRepository;
        this.dataSource = dataSource;
    }
    findAll() {
        return this.carsRepository.find({
            relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test']
        });
    }
    findById(id) {
        return this.carsRepository.findOne({
            where: { id },
            relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test']
        });
    }
    async findByProjectId(projectId) {
        const projectExists = await this.projectsRepository.findOne({ where: { id: projectId } });
        if (!projectExists) {
            throw new common_1.BadRequestException(`Projeto com ID ${projectId} não encontrado`);
        }
        return this.carsRepository.find({
            where: { project: { id: projectId } },
            relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test']
        });
    }
    async create(dto) {
        const displacementExists = await this.displacementsRepository.findOne({ where: { id: dto.displacementId } });
        if (!displacementExists) {
            throw new common_1.BadRequestException(`Cilindrada com ID ${dto.displacementId} não encontrada`);
        }
        const emissionExists = await this.emissionsRepository.findOne({ where: { id: dto.emissionId } });
        if (!emissionExists) {
            throw new common_1.BadRequestException(`Emissão com ID ${dto.emissionId} não encontrada`);
        }
        const engineExists = await this.enginesRepository.findOne({ where: { id: dto.engineId } });
        if (!engineExists) {
            throw new common_1.BadRequestException(`Motor com ID ${dto.engineId} não encontrado`);
        }
        const exchangeExists = await this.exchangesRepository.findOne({ where: { id: dto.exchangeId } });
        if (!exchangeExists) {
            throw new common_1.BadRequestException(`Câmbio com ID ${dto.exchangeId} não encontrado`);
        }
        const powerExists = await this.powersRepository.findOne({ where: { id: dto.powerId } });
        if (!powerExists) {
            throw new common_1.BadRequestException(`Potência com ID ${dto.powerId} não encontrada`);
        }
        const projectExists = await this.projectsRepository.findOne({ where: { id: dto.projectId } });
        if (!projectExists) {
            throw new common_1.BadRequestException(`Projeto com ID ${dto.projectId} não encontrado`);
        }
        if (dto.testIds && dto.testIds.length > 0) {
            for (const testId of dto.testIds) {
                const testExists = await this.testsRepository.findOne({ where: { id: testId } });
                if (!testExists) {
                    throw new common_1.BadRequestException(`Teste com ID ${testId} não encontrado`);
                }
            }
        }
        const car = new Cars_1.Cars();
        car.phase = dto.phase ?? null;
        car.classification = dto.classification ?? null;
        car.qtd = dto.qtd ?? null;
        car.createdAt = new Date();
        car.displacement = { id: dto.displacementId };
        car.emission = { id: dto.emissionId };
        car.engine = { id: dto.engineId };
        car.exchange = { id: dto.exchangeId };
        car.power = { id: dto.powerId };
        car.project = { id: dto.projectId };
        const savedCar = await this.carsRepository.save(car);
        if (dto.testIds && dto.testIds.length > 0) {
            for (const testId of dto.testIds) {
                const testCar = new TestsCar_1.TestsCar();
                testCar.car = savedCar;
                testCar.test = { id: testId };
                await this.testsCarRepository.save(testCar);
            }
        }
        return this.findById(savedCar.id);
    }
    async update(id, dto) {
        const car = await this.carsRepository.findOne({ where: { id } });
        if (!car)
            return null;
        if (dto.testIds && dto.testIds.length > 0) {
            for (const testId of dto.testIds) {
                const testExists = await this.testsRepository.findOne({ where: { id: testId } });
                if (!testExists) {
                    throw new common_1.BadRequestException(`Teste com ID ${testId} não encontrado`);
                }
            }
        }
        if (dto.phase !== undefined)
            car.phase = dto.phase;
        if (dto.classification !== undefined)
            car.classification = dto.classification;
        if (dto.qtd !== undefined)
            car.qtd = dto.qtd;
        if (dto.displacementId !== undefined && dto.displacementId) {
            car.displacement = { id: dto.displacementId };
        }
        if (dto.emissionId !== undefined && dto.emissionId) {
            car.emission = { id: dto.emissionId };
        }
        if (dto.engineId !== undefined && dto.engineId) {
            car.engine = { id: dto.engineId };
        }
        if (dto.exchangeId !== undefined && dto.exchangeId) {
            car.exchange = { id: dto.exchangeId };
        }
        if (dto.powerId !== undefined && dto.powerId) {
            car.power = { id: dto.powerId };
        }
        if (dto.projectId !== undefined && dto.projectId) {
            car.project = { id: dto.projectId };
        }
        const updatedCar = await this.carsRepository.save(car);
        if (dto.testIds !== undefined) {
            await this.testsCarRepository.delete({ car: { id: car.id } });
            if (dto.testIds.length > 0) {
                for (const testId of dto.testIds) {
                    const testCar = new TestsCar_1.TestsCar();
                    testCar.car = updatedCar;
                    testCar.test = { id: testId };
                    await this.testsCarRepository.save(testCar);
                }
            }
        }
        return this.findById(updatedCar.id);
    }
    async remove(id) {
        const car = await this.carsRepository.findOne({ where: { id } });
        if (!car)
            return null;
        await this.carsRepository.remove(car);
        return { message: 'Carro removido com sucesso' };
    }
    async findTestsByCarId(carId) {
        const testsCar = await this.testsCarRepository.find({ where: { car: { id: carId } }, relations: ['test'] });
        return testsCar.map(tc => tc.test);
    }
    async createMultiple(dto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const allDisplacementIds = new Set();
            const allEmissionIds = new Set();
            const allEngineIds = new Set();
            const allExchangeIds = new Set();
            const allPowerIds = new Set();
            const allProjectIds = new Set();
            const allTestIds = new Set();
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
            const displacements = await this.displacementsRepository.find({
                where: { id: (0, typeorm_2.In)(Array.from(allDisplacementIds)) }
            });
            if (displacements.length !== allDisplacementIds.size) {
                throw new common_1.BadRequestException('Uma ou mais cilindradas não foram encontradas');
            }
            const emissions = await this.emissionsRepository.find({
                where: { id: (0, typeorm_2.In)(Array.from(allEmissionIds)) }
            });
            if (emissions.length !== allEmissionIds.size) {
                throw new common_1.BadRequestException('Uma ou mais emissões não foram encontradas');
            }
            const engines = await this.enginesRepository.find({
                where: { id: (0, typeorm_2.In)(Array.from(allEngineIds)) }
            });
            if (engines.length !== allEngineIds.size) {
                throw new common_1.BadRequestException('Um ou mais motores não foram encontrados');
            }
            const exchanges = await this.exchangesRepository.find({
                where: { id: (0, typeorm_2.In)(Array.from(allExchangeIds)) }
            });
            if (exchanges.length !== allExchangeIds.size) {
                throw new common_1.BadRequestException('Um ou mais câmbios não foram encontrados');
            }
            const powers = await this.powersRepository.find({
                where: { id: (0, typeorm_2.In)(Array.from(allPowerIds)) }
            });
            if (powers.length !== allPowerIds.size) {
                throw new common_1.BadRequestException('Uma ou mais potências não foram encontradas');
            }
            const projects = await this.projectsRepository.find({
                where: { id: (0, typeorm_2.In)(Array.from(allProjectIds)) }
            });
            if (projects.length !== allProjectIds.size) {
                throw new common_1.BadRequestException('Um ou mais projetos não foram encontrados');
            }
            if (allTestIds.size > 0) {
                const tests = await this.testsRepository.find({
                    where: { id: (0, typeorm_2.In)(Array.from(allTestIds)) }
                });
                if (tests.length !== allTestIds.size) {
                    throw new common_1.BadRequestException('Um ou mais testes não foram encontrados');
                }
            }
            const createdCars = [];
            const carsTestsRelations = [];
            for (const carDto of dto.cars) {
                const car = new Cars_1.Cars();
                car.phase = carDto.phase ?? null;
                car.classification = carDto.classification ?? null;
                car.qtd = carDto.qtd ?? null;
                car.createdAt = new Date();
                car.displacement = { id: carDto.displacementId };
                car.emission = { id: carDto.emissionId };
                car.engine = { id: carDto.engineId };
                car.exchange = { id: carDto.exchangeId };
                car.power = { id: carDto.powerId };
                car.project = { id: carDto.projectId };
                const savedCar = await queryRunner.manager.save(Cars_1.Cars, car);
                createdCars.push(savedCar);
                if (carDto.testIds && carDto.testIds.length > 0) {
                    carsTestsRelations.push({
                        car: savedCar,
                        testIds: carDto.testIds
                    });
                }
            }
            const testCarEntities = [];
            for (const relation of carsTestsRelations) {
                for (const testId of relation.testIds) {
                    const testCar = new TestsCar_1.TestsCar();
                    testCar.car = relation.car;
                    testCar.test = { id: testId };
                    testCarEntities.push(testCar);
                }
            }
            if (testCarEntities.length > 0) {
                await queryRunner.manager.save(TestsCar_1.TestsCar, testCarEntities);
            }
            await queryRunner.commitTransaction();
            return this.carsRepository.find({
                where: { id: (0, typeorm_2.In)(createdCars.map(car => car.id)) },
                relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'testsCars', 'testsCars.test']
            });
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
};
exports.CarsService = CarsService;
exports.CarsService = CarsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Cars_1.Cars)),
    __param(1, (0, typeorm_1.InjectRepository)(TestsCar_1.TestsCar)),
    __param(2, (0, typeorm_1.InjectRepository)(Tests_1.Tests)),
    __param(3, (0, typeorm_1.InjectRepository)(Displacements_1.Displacements)),
    __param(4, (0, typeorm_1.InjectRepository)(Emissions_1.Emissions)),
    __param(5, (0, typeorm_1.InjectRepository)(Engines_1.Engines)),
    __param(6, (0, typeorm_1.InjectRepository)(Exchanges_1.Exchanges)),
    __param(7, (0, typeorm_1.InjectRepository)(Powers_1.Powers)),
    __param(8, (0, typeorm_1.InjectRepository)(Projects_1.Projects)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], CarsService);
//# sourceMappingURL=cars.js.map