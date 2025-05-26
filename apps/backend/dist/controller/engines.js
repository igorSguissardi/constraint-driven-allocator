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
exports.EnginesController = void 0;
const common_1 = require("@nestjs/common");
const engines_1 = require("../service/engines");
const Engines_1 = require("../models/entities/Engines");
const engine_dto_1 = require("../dto/engine.dto");
const swagger_1 = require("@nestjs/swagger");
let EnginesController = class EnginesController {
    enginesService;
    constructor(enginesService) {
        this.enginesService = enginesService;
    }
    async findAll() {
        return this.enginesService.findAll();
    }
    async findById(id) {
        return this.enginesService.findById(id);
    }
    async create(engineDto) {
        return this.enginesService.create(engineDto);
    }
    async update(id, engineDto) {
        return this.enginesService.update(id, engineDto);
    }
    async delete(id) {
        return this.enginesService.delete(id);
    }
};
exports.EnginesController = EnginesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os motores', description: 'Retorna uma lista de todos os motores cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de motores retornada com sucesso', type: [Engines_1.Engines] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EnginesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar motor por ID', description: 'Retorna um motor pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do motor', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Motor encontrado com sucesso', type: Engines_1.Engines }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Motor não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EnginesController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar novo motor', description: 'Cria um novo motor com os dados fornecidos' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Motor criado com sucesso', type: Engines_1.Engines }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [engine_dto_1.CreateEngineDto]),
    __metadata("design:returntype", Promise)
], EnginesController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar motor', description: 'Atualiza os dados de um motor existente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do motor', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Motor atualizado com sucesso', type: Engines_1.Engines }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Motor não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, engine_dto_1.UpdateEngineDto]),
    __metadata("design:returntype", Promise)
], EnginesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover motor', description: 'Remove um motor do sistema' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do motor', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Motor removido com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Motor não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EnginesController.prototype, "delete", null);
exports.EnginesController = EnginesController = __decorate([
    (0, swagger_1.ApiTags)('Motores'),
    (0, common_1.Controller)('api/engines'),
    __metadata("design:paramtypes", [engines_1.EnginesService])
], EnginesController);
//# sourceMappingURL=engines.js.map