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
const Requests_1 = require("../models/entities/Requests");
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
    requestsRepository;
    dataSource;
    constructor(carsRepository, testsCarRepository, testsRepository, displacementsRepository, emissionsRepository, enginesRepository, exchangesRepository, powersRepository, projectsRepository, requestsRepository, dataSource) {
        this.carsRepository = carsRepository;
        this.testsCarRepository = testsCarRepository;
        this.testsRepository = testsRepository;
        this.displacementsRepository = displacementsRepository;
        this.emissionsRepository = emissionsRepository;
        this.enginesRepository = enginesRepository;
        this.exchangesRepository = exchangesRepository;
        this.powersRepository = powersRepository;
        this.projectsRepository = projectsRepository;
        this.requestsRepository = requestsRepository;
        this.dataSource = dataSource;
    }
    findAll() {
        return this.carsRepository.find({
            relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test']
        });
    }
    findById(id) {
        return this.carsRepository.findOne({
            where: { id },
            relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test']
        });
    }
    async findByProjectId(projectId) {
        const projectExists = await this.projectsRepository.findOne({ where: { id: projectId } });
        if (!projectExists) {
            throw new common_1.BadRequestException(`Projeto com ID ${projectId} não encontrado`);
        }
        return this.carsRepository.find({
            where: { project: { id: projectId } },
            relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test']
        });
    }
    async create(dto) {
        console.log('testIds recebidos na criação (são request IDs):', dto.testIds);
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
            console.log('Validando requests com IDs:', dto.testIds);
            for (const requestId of dto.testIds) {
                const requestExists = await this.requestsRepository.findOne({ where: { id: requestId } });
                if (!requestExists) {
                    throw new common_1.BadRequestException(`Request com ID ${requestId} não encontrada`);
                }
                console.log(`Request ${requestId} validada com sucesso`);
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
                    }
                    else {
                        console.log(`Request ${requestId} não encontrada`);
                    }
                }
                catch (error) {
                    console.error(`Erro ao associar request ${requestId} ao carro ${savedCar.id}:`, error);
                }
            }
        }
        return this.findById(savedCar.id);
    }
    async update(id, dto) {
        console.log('testIds recebidos na atualização (são request IDs):', dto.testIds);
        const car = await this.carsRepository.findOne({ where: { id } });
        if (!car)
            return null;
        if (dto.testIds && dto.testIds.length > 0) {
            console.log('Validando requests com IDs:', dto.testIds);
            for (const requestId of dto.testIds) {
                const requestExists = await this.requestsRepository.findOne({ where: { id: requestId } });
                if (!requestExists) {
                    throw new common_1.BadRequestException(`Request com ID ${requestId} não encontrada`);
                }
                console.log(`Request ${requestId} validada com sucesso`);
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
            console.log('Atualizando associações de requests:', dto.testIds);
            await this.requestsRepository.update({ car: { id: car.id } }, { car: null });
            console.log(`Removidas associações existentes para o carro ${car.id}`);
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
                        }
                        else {
                            console.log(`Request ${requestId} não encontrada`);
                        }
                    }
                    catch (error) {
                        console.error(`Erro ao reasociar request ${requestId} ao carro ${updatedCar.id}:`, error);
                    }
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
        return [];
    }
    async findRequestsByCarId(carId) {
        const car = await this.carsRepository.findOne({ where: { id: carId } });
        if (!car) {
            throw new common_1.NotFoundException(`Carro com ID ${carId} não encontrado`);
        }
        return this.requestsRepository.find({
            where: { car: { id: carId } },
            relations: ['test', 'project', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user']
        });
    }
    async uncoupleRequestFromCar(carId, requestId) {
        const car = await this.carsRepository.findOne({ where: { id: carId } });
        if (!car) {
            throw new common_1.NotFoundException(`Carro com ID ${carId} não encontrado`);
        }
        const request = await this.requestsRepository.findOne({
            where: { id: requestId, car: { id: carId } },
            relations: ['car']
        });
        if (!request) {
            throw new common_1.NotFoundException(`Demanda de teste com ID ${requestId} não encontrada ou não está associada ao carro ${carId}`);
        }
        request.car = null;
        await this.requestsRepository.save(request);
        return {
            message: `Demanda de teste ${requestId} desacoplada do carro ${carId} com sucesso`
        };
    }
    async coupleRequestFromCar(carId, requestId) {
        const car = await this.carsRepository.findOne({ where: { id: carId } });
        if (!car) {
            throw new common_1.NotFoundException(`Carro com ID ${carId} não encontrado`);
        }
        const request = await this.requestsRepository.findOne({
            where: { id: requestId }
        });
        if (!request) {
            throw new common_1.NotFoundException(`Demanda de teste com ID ${requestId}`);
        }
        request.car = car;
        await this.requestsRepository.save(request);
        return {
            message: `Demanda de teste ${requestId} desacoplada do carro ${carId} com sucesso`
        };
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
                console.log('Validando requests em lote:', Array.from(allTestIds));
                const requests = await this.requestsRepository.find({
                    where: { id: (0, typeorm_2.In)(Array.from(allTestIds)) }
                });
                if (requests.length !== allTestIds.size) {
                    throw new common_1.BadRequestException('Uma ou mais requests não foram encontradas');
                }
                console.log(`${requests.length} requests validadas com sucesso em lote`);
            }
            const createdCars = [];
            for (const carDto of dto.cars) {
                console.log('testIds recebidos para carro em lote (são request IDs):', carDto.testIds);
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
                    console.log(`Associando ${carDto.testIds.length} requests ao carro ${savedCar.id}:`, carDto.testIds);
                    for (const requestId of carDto.testIds) {
                        try {
                            const request = await this.requestsRepository.findOne({
                                where: { id: requestId }
                            });
                            if (request) {
                                request.car = savedCar;
                                await queryRunner.manager.save(Requests_1.Requests, request);
                                console.log(`Request ${requestId} associada ao carro ${savedCar.id} em lote`);
                            }
                            else {
                                console.log(`Request ${requestId} não encontrada em lote`);
                            }
                        }
                        catch (error) {
                            console.error(`Erro ao alocar request ${requestId} ao carro ${savedCar.id}:`, error);
                        }
                    }
                }
            }
            await queryRunner.commitTransaction();
            return this.carsRepository.find({
                where: { id: (0, typeorm_2.In)(createdCars.map(car => car.id)) },
                relations: ['displacement', 'emission', 'engine', 'exchange', 'power', 'project', 'requests', 'requests.test']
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
    __param(9, (0, typeorm_1.InjectRepository)(Requests_1.Requests)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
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