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
exports.RequestAreasController = void 0;
const common_1 = require("@nestjs/common");
const request_areas_1 = require("../service/request-areas");
const RequestAreas_1 = require("../models/entities/RequestAreas");
const request_area_dto_1 = require("../dto/request-area.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../modules/jwt-auth.guard");
const roles_guard_1 = require("../modules/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
let RequestAreasController = class RequestAreasController {
    requestAreasService;
    constructor(requestAreasService) {
        this.requestAreasService = requestAreasService;
    }
    async findAll() {
        return this.requestAreasService.findAll();
    }
    async findById(id) {
        return this.requestAreasService.findById(id);
    }
    async create(requestAreaDto) {
        return this.requestAreasService.create(requestAreaDto);
    }
    async update(id, requestAreaDto) {
        return this.requestAreasService.update(id, requestAreaDto);
    }
    async delete(id) {
        await this.requestAreasService.delete(id);
        return { message: 'Área de requisição removida com sucesso' };
    }
};
exports.RequestAreasController = RequestAreasController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar todas as áreas de requisição',
        description: 'Retorna uma lista de todas as áreas de requisição cadastradas'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Lista de áreas de requisição retornada com sucesso',
        type: [RequestAreas_1.RequestAreas]
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RequestAreasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Buscar área de requisição por ID',
        description: 'Retorna uma área de requisição pelo seu ID'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da área de requisição', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Área de requisição encontrada com sucesso', type: RequestAreas_1.RequestAreas }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Área de requisição não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RequestAreasController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({
        summary: 'Criar nova área de requisição',
        description: 'Cria uma nova área de requisição com os dados fornecidos'
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Área de requisição criada com sucesso', type: RequestAreas_1.RequestAreas }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [request_area_dto_1.CreateRequestAreaDto]),
    __metadata("design:returntype", Promise)
], RequestAreasController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({
        summary: 'Atualizar área de requisição',
        description: 'Atualiza os dados de uma área de requisição existente'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da área de requisição', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Área de requisição atualizada com sucesso', type: RequestAreas_1.RequestAreas }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Área de requisição não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, request_area_dto_1.UpdateRequestAreaDto]),
    __metadata("design:returntype", Promise)
], RequestAreasController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({
        summary: 'Remover área de requisição',
        description: 'Remove uma área de requisição do sistema'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da área de requisição', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Área de requisição removida com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Área de requisição não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RequestAreasController.prototype, "delete", null);
exports.RequestAreasController = RequestAreasController = __decorate([
    (0, swagger_1.ApiTags)('Áreas de Requisição'),
    (0, common_1.Controller)('api/request-areas'),
    __metadata("design:paramtypes", [request_areas_1.RequestAreasService])
], RequestAreasController);
//# sourceMappingURL=request-areas.js.map