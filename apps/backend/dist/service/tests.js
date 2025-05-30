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
exports.TestsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Tests_1 = require("../models/entities/Tests");
let TestsService = class TestsService {
    testsRepository;
    constructor(testsRepository) {
        this.testsRepository = testsRepository;
    }
    async findAll() {
        return this.testsRepository.find();
    }
    async findById(id) {
        const test = await this.testsRepository.findOne({
            where: { id },
            relations: ['requests', 'testsCars']
        });
        if (!test) {
            throw new common_1.NotFoundException(`Teste com ID ${id} não encontrado`);
        }
        return test;
    }
    async create(testDto) {
        if (!testDto.name) {
            throw new common_1.BadRequestException('Nome é obrigatório');
        }
        const test = this.testsRepository.create({
            ...testDto,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        return this.testsRepository.save(test);
    }
    async update(id, testDto) {
        const test = await this.findById(id);
        Object.assign(test, {
            ...testDto,
            updatedAt: new Date(),
        });
        return this.testsRepository.save(test);
    }
    async delete(id) {
        const test = await this.findById(id);
        await this.testsRepository.remove(test);
    }
};
exports.TestsService = TestsService;
exports.TestsService = TestsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Tests_1.Tests)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TestsService);
//# sourceMappingURL=tests.js.map