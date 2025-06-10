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
exports.RequestsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Requests_1 = require("../models/entities/Requests");
const Tests_1 = require("../models/entities/Tests");
const Projects_1 = require("../models/entities/Projects");
const Engines_1 = require("../models/entities/Engines");
const Displacements_1 = require("../models/entities/Displacements");
const Powers_1 = require("../models/entities/Powers");
const Exchanges_1 = require("../models/entities/Exchanges");
const Emissions_1 = require("../models/entities/Emissions");
const Users_1 = require("../models/entities/Users");
const Cars_1 = require("../models/entities/Cars");
let RequestsService = class RequestsService {
    requestsRepository;
    testsRepository;
    projectsRepository;
    enginesRepository;
    displacementsRepository;
    powersRepository;
    exchangesRepository;
    emissionsRepository;
    carsRepository;
    usersRepository;
    constructor(requestsRepository, testsRepository, projectsRepository, enginesRepository, displacementsRepository, powersRepository, exchangesRepository, emissionsRepository, carsRepository, usersRepository) {
        this.requestsRepository = requestsRepository;
        this.testsRepository = testsRepository;
        this.projectsRepository = projectsRepository;
        this.enginesRepository = enginesRepository;
        this.displacementsRepository = displacementsRepository;
        this.powersRepository = powersRepository;
        this.exchangesRepository = exchangesRepository;
        this.emissionsRepository = emissionsRepository;
        this.carsRepository = carsRepository;
        this.usersRepository = usersRepository;
    }
    async findAll() {
        return this.requestsRepository.find({
            relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
        });
    }
    async findById(id) {
        const request = await this.requestsRepository.findOne({
            where: { id },
            relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
        });
        if (!request) {
            throw new common_1.NotFoundException(`Demanda de teste com ID ${id} não encontrada`);
        }
        return request;
    }
    async create(dto, userId) {
        const testExists = await this.testsRepository.findOne({ where: { id: dto.testId } });
        if (!testExists) {
            throw new common_1.BadRequestException(`Teste com ID ${dto.testId} não encontrado`);
        }
        const projectExists = await this.projectsRepository.findOne({ where: { id: dto.projectId } });
        if (!projectExists) {
            throw new common_1.BadRequestException(`Projeto com ID ${dto.projectId} não encontrado`);
        }
        if (dto.engineId) {
            const engineExists = await this.enginesRepository.findOne({ where: { id: dto.engineId } });
            if (!engineExists) {
                throw new common_1.BadRequestException(`Motor com ID ${dto.engineId} não encontrado`);
            }
        }
        if (dto.displacementId) {
            const displacementExists = await this.displacementsRepository.findOne({ where: { id: dto.displacementId } });
            if (!displacementExists) {
                throw new common_1.BadRequestException(`Cilindrada com ID ${dto.displacementId} não encontrada`);
            }
        }
        if (dto.powerId) {
            const powerExists = await this.powersRepository.findOne({ where: { id: dto.powerId } });
            if (!powerExists) {
                throw new common_1.BadRequestException(`Potência com ID ${dto.powerId} não encontrada`);
            }
        }
        if (dto.carId) {
            const carExists = await this.carsRepository.findOne({ where: { id: dto.carId } });
            if (!carExists) {
                throw new common_1.BadRequestException(`Carro com ID ${dto.carId} não encontrado`);
            }
        }
        if (dto.exchangeId) {
            const exchangeExists = await this.exchangesRepository.findOne({ where: { id: dto.exchangeId } });
            if (!exchangeExists) {
                throw new common_1.BadRequestException(`Câmbio com ID ${dto.exchangeId} não encontrado`);
            }
        }
        if (dto.emissionId) {
            const emissionExists = await this.emissionsRepository.findOne({ where: { id: dto.emissionId } });
            if (!emissionExists) {
                throw new common_1.BadRequestException(`Emissão com ID ${dto.emissionId} não encontrada`);
            }
        }
        const userExists = await this.usersRepository.findOne({ where: { id: userId } });
        if (!userExists) {
            throw new common_1.BadRequestException(`Usuário com ID ${userId} não encontrado`);
        }
        const request = new Requests_1.Requests();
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
        request.test = { id: dto.testId };
        request.project = { id: dto.projectId };
        if (dto.carId) {
            request.car = { id: dto.carId };
        }
        if (dto.engineId) {
            request.engine = { id: dto.engineId };
        }
        if (dto.displacementId) {
            request.displacement = { id: dto.displacementId };
        }
        if (dto.powerId) {
            request.power = { id: dto.powerId };
        }
        if (dto.exchangeId) {
            request.exchange = { id: dto.exchangeId };
        }
        if (dto.emissionId) {
            request.emission = { id: dto.emissionId };
        }
        request.user = { id: userId };
        return this.requestsRepository.save(request);
    }
    async update(id, dto, userId) {
        const request = await this.findById(id);
        const updateData = {
            id: request.id,
            updatedAt: new Date()
        };
        if (dto.workingDays !== undefined)
            updateData.workingDays = dto.workingDays;
        if (dto.description !== undefined)
            updateData.description = dto.description;
        if (dto.phase !== undefined)
            updateData.phase = dto.phase;
        if (dto.classification !== undefined)
            updateData.classification = dto.classification;
        if (dto.carbody !== undefined)
            updateData.carbody = dto.carbody;
        if (dto.local !== undefined)
            updateData.local = dto.local;
        if (dto.destructive !== undefined)
            updateData.destructive = dto.destructive;
        if (dto.simulacaoVirtual !== undefined)
            updateData.simulacaoVirtual = dto.simulacaoVirtual;
        if (dto.simulacaoFisica !== undefined)
            updateData.simulacaoFisica = dto.simulacaoFisica;
        if (dto.testeBancada !== undefined)
            updateData.testeBancada = dto.testeBancada;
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
    async delete(id) {
        const request = await this.findById(id);
        await this.requestsRepository.remove(request);
    }
    async findByUserId(userId) {
        return this.requestsRepository.find({
            where: { user: { id: userId } },
            relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
        });
    }
    async findByProjectId(projectId) {
        return this.requestsRepository.find({
            where: { project: { id: projectId } },
            relations: ['test', 'project', 'car', 'engine', 'displacement', 'power', 'exchange', 'emission', 'user'],
        });
    }
};
exports.RequestsService = RequestsService;
exports.RequestsService = RequestsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Requests_1.Requests)),
    __param(1, (0, typeorm_1.InjectRepository)(Tests_1.Tests)),
    __param(2, (0, typeorm_1.InjectRepository)(Projects_1.Projects)),
    __param(3, (0, typeorm_1.InjectRepository)(Engines_1.Engines)),
    __param(4, (0, typeorm_1.InjectRepository)(Displacements_1.Displacements)),
    __param(5, (0, typeorm_1.InjectRepository)(Powers_1.Powers)),
    __param(6, (0, typeorm_1.InjectRepository)(Exchanges_1.Exchanges)),
    __param(7, (0, typeorm_1.InjectRepository)(Emissions_1.Emissions)),
    __param(8, (0, typeorm_1.InjectRepository)(Cars_1.Cars)),
    __param(9, (0, typeorm_1.InjectRepository)(Users_1.Users)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], RequestsService);
//# sourceMappingURL=requests.js.map