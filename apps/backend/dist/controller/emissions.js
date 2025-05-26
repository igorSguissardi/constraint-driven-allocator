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
exports.EmissionsController = void 0;
const common_1 = require("@nestjs/common");
const emissions_1 = require("../service/emissions");
const Emissions_1 = require("../models/entities/Emissions");
const emission_dto_1 = require("../dto/emission.dto");
const swagger_1 = require("@nestjs/swagger");
let EmissionsController = class EmissionsController {
    emissionsService;
    constructor(emissionsService) {
        this.emissionsService = emissionsService;
    }
    async findAll() {
        return this.emissionsService.findAll();
    }
    async findById(id) {
        return this.emissionsService.findById(id);
    }
    async create(emissionDto) {
        return this.emissionsService.create(emissionDto);
    }
    async update(id, emissionDto) {
        return this.emissionsService.update(id, emissionDto);
    }
    async delete(id) {
        return this.emissionsService.delete(id);
    }
};
exports.EmissionsController = EmissionsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as emissões', description: 'Retorna uma lista de todos os padrões de emissão cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de padrões de emissão retornada com sucesso', type: [Emissions_1.Emissions] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EmissionsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar emissão por ID', description: 'Retorna um padrão de emissão pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da emissão', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Padrão de emissão encontrado com sucesso', type: Emissions_1.Emissions }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Padrão de emissão não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EmissionsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar nova emissão', description: 'Cria um novo padrão de emissão com os dados fornecidos' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Padrão de emissão criado com sucesso', type: Emissions_1.Emissions }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [emission_dto_1.CreateEmissionDto]),
    __metadata("design:returntype", Promise)
], EmissionsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar emissão', description: 'Atualiza os dados de um padrão de emissão existente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da emissão', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Padrão de emissão atualizado com sucesso', type: Emissions_1.Emissions }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Padrão de emissão não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, emission_dto_1.UpdateEmissionDto]),
    __metadata("design:returntype", Promise)
], EmissionsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover emissão', description: 'Remove um padrão de emissão do sistema' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da emissão', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Padrão de emissão removido com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Padrão de emissão não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EmissionsController.prototype, "delete", null);
exports.EmissionsController = EmissionsController = __decorate([
    (0, swagger_1.ApiTags)('Emissões'),
    (0, common_1.Controller)('api/emissions'),
    __metadata("design:paramtypes", [emissions_1.EmissionsService])
], EmissionsController);
//# sourceMappingURL=emissions.js.map