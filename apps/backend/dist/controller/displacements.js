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
exports.DisplacementsController = void 0;
const common_1 = require("@nestjs/common");
const displacements_1 = require("../service/displacements");
const Displacements_1 = require("../models/entities/Displacements");
const displacement_dto_1 = require("../dto/displacement.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../modules/jwt-auth.guard");
const roles_guard_1 = require("../modules/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
const user_decorator_1 = require("../decorators/user.decorator");
let DisplacementsController = class DisplacementsController {
    displacementsService;
    constructor(displacementsService) {
        this.displacementsService = displacementsService;
    }
    async findAll() {
        return this.displacementsService.findAll();
    }
    async findById(id) {
        return this.displacementsService.findById(id);
    }
    async create(displacementDto, user) {
        return this.displacementsService.create(displacementDto, user.userId);
    }
    async update(id, displacementDto, user) {
        return this.displacementsService.update(id, displacementDto, user.userId);
    }
    async delete(id) {
        return this.displacementsService.delete(id);
    }
};
exports.DisplacementsController = DisplacementsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as cilindradas', description: 'Retorna uma lista de todas as cilindradas cadastradas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de cilindradas retornada com sucesso', type: [Displacements_1.Displacements] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DisplacementsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar cilindrada por ID', description: 'Retorna uma cilindrada pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da cilindrada', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Cilindrada encontrada com sucesso', type: Displacements_1.Displacements }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Cilindrada não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DisplacementsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Criar nova cilindrada', description: 'Cria uma nova cilindrada com os dados fornecidos' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Cilindrada criada com sucesso', type: Displacements_1.Displacements }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [displacement_dto_1.CreateDisplacementDto, Object]),
    __metadata("design:returntype", Promise)
], DisplacementsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar cilindrada', description: 'Atualiza os dados de uma cilindrada existente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da cilindrada', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Cilindrada atualizada com sucesso', type: Displacements_1.Displacements }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Cilindrada não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, displacement_dto_1.UpdateDisplacementDto, Object]),
    __metadata("design:returntype", Promise)
], DisplacementsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Remover cilindrada', description: 'Remove uma cilindrada do sistema' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da cilindrada', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Cilindrada removida com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Cilindrada não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DisplacementsController.prototype, "delete", null);
exports.DisplacementsController = DisplacementsController = __decorate([
    (0, swagger_1.ApiTags)('Cilindradas'),
    (0, common_1.Controller)('api/displacements'),
    __metadata("design:paramtypes", [displacements_1.DisplacementsService])
], DisplacementsController);
//# sourceMappingURL=displacements.js.map