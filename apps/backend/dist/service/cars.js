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
    constructor(carsRepository, testsCarRepository, testsRepository, displacementsRepository, emissionsRepository, enginesRepository, exchangesRepository, powersRepository, projectsRepository) {
        this.carsRepository = carsRepository;
        this.testsCarRepository = testsCarRepository;
        this.testsRepository = testsRepository;
        this.displacementsRepository = displacementsRepository;
        this.emissionsRepository = emissionsRepository;
        this.enginesRepository = enginesRepository;
        this.exchangesRepository = exchangesRepository;
        this.powersRepository = powersRepository;
        this.projectsRepository = projectsRepository;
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
        typeorm_2.Repository])
], CarsService);
//# sourceMappingURL=cars.js.map