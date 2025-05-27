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
exports.ExchangesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Exchanges_1 = require("../models/entities/Exchanges");
let ExchangesService = class ExchangesService {
    exchangesRepository;
    constructor(exchangesRepository) {
        this.exchangesRepository = exchangesRepository;
    }
    findAll() {
        return this.exchangesRepository.find();
    }
    async findById(id) {
        const exchange = await this.exchangesRepository.findOne({
            where: { id },
            relations: ['cars', 'user', 'projectsExchanges', 'requests'],
        });
        if (!exchange) {
            throw new common_1.NotFoundException(`Exchange with ID ${id} not found`);
        }
        return exchange;
    }
    async create(exchangeDto, userId) {
        if (!exchangeDto.name) {
            throw new common_1.BadRequestException('O nome do câmbio é obrigatório');
        }
        const newExchange = this.exchangesRepository.create({
            ...exchangeDto,
            user: { id: userId },
            status: exchangeDto.status ?? true,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        return this.exchangesRepository.save(newExchange);
    }
    async update(id, exchangeDto, userId) {
        await this.findById(id);
        await this.exchangesRepository.update(id, {
            ...exchangeDto,
            user: { id: userId },
            updatedAt: new Date(),
        });
        return this.findById(id);
    }
    async delete(id) {
        const result = await this.exchangesRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Exchange with ID ${id} not found`);
        }
    }
};
exports.ExchangesService = ExchangesService;
exports.ExchangesService = ExchangesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Exchanges_1.Exchanges)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ExchangesService);
//# sourceMappingURL=exchanges.js.map