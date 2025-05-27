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
exports.PowersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Powers_1 = require("../models/entities/Powers");
let PowersService = class PowersService {
    powersRepository;
    constructor(powersRepository) {
        this.powersRepository = powersRepository;
    }
    findAll() {
        return this.powersRepository.find();
    }
    async findById(id) {
        const power = await this.powersRepository.findOne({
            where: { id },
            relations: ['cars', 'user', 'projectsPowers', 'requests'],
        });
        if (!power) {
            throw new common_1.NotFoundException(`Power with ID ${id} not found`);
        }
        return power;
    }
    async create(powerDto, userId) {
        if (!powerDto.name) {
            throw new common_1.BadRequestException('O nome da potência é obrigatório');
        }
        const newPower = this.powersRepository.create({
            ...powerDto,
            user: { id: userId },
            status: powerDto.status ?? true,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        return this.powersRepository.save(newPower);
    }
    async update(id, powerDto, userId) {
        await this.findById(id);
        await this.powersRepository.update(id, {
            ...powerDto,
            user: { id: userId },
            updatedAt: new Date(),
        });
        return this.findById(id);
    }
    async delete(id) {
        const result = await this.powersRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Power with ID ${id} not found`);
        }
    }
};
exports.PowersService = PowersService;
exports.PowersService = PowersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Powers_1.Powers)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PowersService);
//# sourceMappingURL=powers.js.map