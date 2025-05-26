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
exports.DisplacementsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Displacements_1 = require("../models/entities/Displacements");
let DisplacementsService = class DisplacementsService {
    displacementsRepository;
    constructor(displacementsRepository) {
        this.displacementsRepository = displacementsRepository;
    }
    findAll() {
        return this.displacementsRepository.find();
    }
    async findById(id) {
        const displacement = await this.displacementsRepository.findOne({
            where: { id },
            relations: ['cars', 'user', 'projectsDisplacements', 'requests'],
        });
        if (!displacement) {
            throw new common_1.NotFoundException(`Displacement with ID ${id} not found`);
        }
        return displacement;
    }
    async create(displacementDto, userId) {
        if (!displacementDto.name) {
            throw new common_1.BadRequestException('O nome do deslocamento é obrigatório');
        }
        const newDisplacement = this.displacementsRepository.create({
            ...displacementDto,
            user: { id: userId },
            status: displacementDto.status ?? true,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        return this.displacementsRepository.save(newDisplacement);
    }
    async update(id, displacementDto, userId) {
        await this.findById(id);
        await this.displacementsRepository.update(id, {
            ...displacementDto,
            user: { id: userId },
            updatedAt: new Date(),
        });
        return this.findById(id);
    }
    async delete(id) {
        const result = await this.displacementsRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Displacement with ID ${id} not found`);
        }
    }
};
exports.DisplacementsService = DisplacementsService;
exports.DisplacementsService = DisplacementsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Displacements_1.Displacements)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DisplacementsService);
//# sourceMappingURL=displacements.js.map