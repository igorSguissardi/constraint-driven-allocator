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
exports.EmissionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Emissions_1 = require("../models/entities/Emissions");
let EmissionsService = class EmissionsService {
    emissionsRepository;
    constructor(emissionsRepository) {
        this.emissionsRepository = emissionsRepository;
    }
    findAll() {
        return this.emissionsRepository.find();
    }
    async findById(id) {
        const emission = await this.emissionsRepository.findOne({
            where: { id },
            relations: ['cars', 'user', 'projectsEmissions', 'requests'],
        });
        if (!emission) {
            throw new common_1.NotFoundException(`Emission with ID ${id} not found`);
        }
        return emission;
    }
    async create(emissionDto, userId) {
        if (!emissionDto.name) {
            throw new common_1.BadRequestException('O nome da emissão é obrigatório');
        }
        const newEmission = this.emissionsRepository.create({
            ...emissionDto,
            user: { id: userId },
            status: emissionDto.status ?? true,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        return this.emissionsRepository.save(newEmission);
    }
    async update(id, emissionDto, userId) {
        await this.findById(id);
        await this.emissionsRepository.update(id, {
            ...emissionDto,
            user: { id: userId },
            updatedAt: new Date(),
        });
        return this.findById(id);
    }
    async delete(id) {
        const result = await this.emissionsRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Emission with ID ${id} not found`);
        }
    }
};
exports.EmissionsService = EmissionsService;
exports.EmissionsService = EmissionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Emissions_1.Emissions)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmissionsService);
//# sourceMappingURL=emissions.js.map