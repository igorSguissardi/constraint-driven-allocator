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
exports.RequestsController = void 0;
const common_1 = require("@nestjs/common");
const requests_1 = require("../service/requests");
const Requests_1 = require("../models/entities/Requests");
const request_dto_1 = require("../dto/request.dto");
const swagger_1 = require("@nestjs/swagger");
let RequestsController = class RequestsController {
    requestsService;
    constructor(requestsService) {
        this.requestsService = requestsService;
    }
    async findAll() {
        return this.requestsService.findAll();
    }
    async findById(id) {
        return this.requestsService.findById(id);
    }
    async findByUserId(userId) {
        return this.requestsService.findByUserId(userId);
    }
    async create(dto) {
        const result = await this.requestsService.create(dto);
        return this.requestsService.findById(result.id);
    }
    async update(id, dto) {
        return this.requestsService.update(id, dto);
    }
    async delete(id) {
        await this.requestsService.delete(id);
        return { message: 'Demanda de teste removida com sucesso' };
    }
};
exports.RequestsController = RequestsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as demandas de teste', description: 'Retorna uma lista de todas as demandas de teste cadastradas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de demandas de teste retornada com sucesso', type: [Requests_1.Requests] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RequestsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar demanda de teste por ID', description: 'Retorna uma demanda de teste pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da demanda de teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Demanda de teste encontrada com sucesso', type: Requests_1.Requests }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Demanda de teste não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RequestsController.prototype, "findById", null);
__decorate([
    (0, common_1.Get)('user/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar demandas de teste por usuário', description: 'Retorna todas as demandas de teste associadas a um usuário específico pelo seu ID.' }),
    (0, swagger_1.ApiParam)({ name: 'userId', description: 'ID do usuário', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de demandas de teste do usuário retornada com sucesso', type: [Requests_1.Requests] }),
    __param(0, (0, common_1.Param)('userId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RequestsController.prototype, "findByUserId", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar nova demanda de teste', description: 'Cria uma nova demanda de teste com os dados fornecidos' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Demanda de teste criada com sucesso', type: Requests_1.Requests }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [request_dto_1.CreateRequestDto]),
    __metadata("design:returntype", Promise)
], RequestsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar demanda de teste', description: 'Atualiza os dados de uma demanda de teste existente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da demanda de teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Demanda de teste atualizada com sucesso', type: Requests_1.Requests }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Demanda de teste não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, request_dto_1.UpdateRequestDto]),
    __metadata("design:returntype", Promise)
], RequestsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover demanda de teste', description: 'Remove uma demanda de teste do sistema' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da demanda de teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Demanda de teste removida com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Demanda de teste não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RequestsController.prototype, "delete", null);
exports.RequestsController = RequestsController = __decorate([
    (0, swagger_1.ApiTags)('Demandas de Teste'),
    (0, common_1.Controller)('api/requests'),
    __metadata("design:paramtypes", [requests_1.RequestsService])
], RequestsController);
//# sourceMappingURL=requests.js.map