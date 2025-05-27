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
exports.PowersController = void 0;
const common_1 = require("@nestjs/common");
const powers_1 = require("../service/powers");
const Powers_1 = require("../models/entities/Powers");
const power_dto_1 = require("../dto/power.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../modules/jwt-auth.guard");
const roles_guard_1 = require("../modules/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
const user_decorator_1 = require("../decorators/user.decorator");
let PowersController = class PowersController {
    powersService;
    constructor(powersService) {
        this.powersService = powersService;
    }
    async findAll() {
        return this.powersService.findAll();
    }
    async findById(id) {
        return this.powersService.findById(id);
    }
    async create(powerDto, user) {
        return this.powersService.create(powerDto, user.userId);
    }
    async update(id, powerDto, user) {
        return this.powersService.update(id, powerDto, user.userId);
    }
    async delete(id) {
        return this.powersService.delete(id);
    }
};
exports.PowersController = PowersController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as potências', description: 'Retorna uma lista de todas as potências cadastradas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de potências retornada com sucesso', type: [Powers_1.Powers] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PowersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar potência por ID', description: 'Retorna uma potência pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da potência', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Potência encontrada com sucesso', type: Powers_1.Powers }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Potência não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PowersController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Criar nova potência', description: 'Cria uma nova potência com os dados fornecidos' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Potência criada com sucesso', type: Powers_1.Powers }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [power_dto_1.CreatePowerDto, Object]),
    __metadata("design:returntype", Promise)
], PowersController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar potência', description: 'Atualiza os dados de uma potência existente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da potência', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Potência atualizada com sucesso', type: Powers_1.Powers }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Potência não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, power_dto_1.UpdatePowerDto, Object]),
    __metadata("design:returntype", Promise)
], PowersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Remover potência', description: 'Remove uma potência do sistema' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da potência', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Potência removida com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Potência não encontrada' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PowersController.prototype, "delete", null);
exports.PowersController = PowersController = __decorate([
    (0, swagger_1.ApiTags)('Potências'),
    (0, common_1.Controller)('api/powers'),
    __metadata("design:paramtypes", [powers_1.PowersService])
], PowersController);
//# sourceMappingURL=powers.js.map