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
exports.RequestAreasService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const RequestAreas_1 = require("../models/entities/RequestAreas");
let RequestAreasService = class RequestAreasService {
    requestAreasRepository;
    constructor(requestAreasRepository) {
        this.requestAreasRepository = requestAreasRepository;
    }
    async findAll() {
        return this.requestAreasRepository.find({
            relations: ['users'],
        });
    }
    async findById(id) {
        const requestArea = await this.requestAreasRepository.findOne({
            where: { id },
            relations: ['users'],
        });
        if (!requestArea) {
            throw new common_1.NotFoundException(`Área de requisição com ID ${id} não encontrada`);
        }
        return requestArea;
    }
    async create(requestAreaDto) {
        const requestArea = this.requestAreasRepository.create({
            name: requestAreaDto.name,
            createdAt: new Date(),
        });
        return this.requestAreasRepository.save(requestArea);
    }
    async update(id, requestAreaDto) {
        const requestArea = await this.findById(id);
        if (requestAreaDto.name !== undefined) {
            requestArea.name = requestAreaDto.name;
        }
        return this.requestAreasRepository.save(requestArea);
    }
    async delete(id) {
        const requestArea = await this.findById(id);
        await this.requestAreasRepository.remove(requestArea);
    }
};
exports.RequestAreasService = RequestAreasService;
exports.RequestAreasService = RequestAreasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(RequestAreas_1.RequestAreas)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RequestAreasService);
//# sourceMappingURL=request-areas.js.map