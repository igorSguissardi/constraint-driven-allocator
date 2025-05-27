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
exports.EnginesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Engines_1 = require("../models/entities/Engines");
let EnginesService = class EnginesService {
    enginesRepository;
    constructor(enginesRepository) {
        this.enginesRepository = enginesRepository;
    }
    findAll() {
        return this.enginesRepository.find();
    }
    async findById(id) {
        const engine = await this.enginesRepository.findOne({
            where: { id },
            relations: ['cars', 'user', 'projectsEngines', 'requests'],
        });
        if (!engine) {
            throw new common_1.NotFoundException(`Engine with ID ${id} not found`);
        }
        return engine;
    }
    async create(engineDto, userId) {
        if (!engineDto.name) {
            throw new common_1.BadRequestException('O nome do motor é obrigatório');
        }
        const newEngine = this.enginesRepository.create({
            ...engineDto,
            status: engineDto.status ?? true,
            user: userId ? { id: userId } : undefined,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        return this.enginesRepository.save(newEngine);
    }
    async update(id, engineDto, userId) {
        await this.findById(id);
        await this.enginesRepository.update(id, {
            ...engineDto,
            user: { id: userId },
            updatedAt: new Date(),
        });
        return this.findById(id);
    }
    async delete(id) {
        const result = await this.enginesRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Engine with ID ${id} not found`);
        }
    }
};
exports.EnginesService = EnginesService;
exports.EnginesService = EnginesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Engines_1.Engines)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EnginesService);
//# sourceMappingURL=engines.js.map