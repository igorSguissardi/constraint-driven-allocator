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
exports.ExchangesController = void 0;
const common_1 = require("@nestjs/common");
const exchanges_1 = require("../service/exchanges");
const Exchanges_1 = require("../models/entities/Exchanges");
const exchange_dto_1 = require("../dto/exchange.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../modules/jwt-auth.guard");
const roles_guard_1 = require("../modules/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
const user_decorator_1 = require("../decorators/user.decorator");
let ExchangesController = class ExchangesController {
    exchangesService;
    constructor(exchangesService) {
        this.exchangesService = exchangesService;
    }
    async findAll() {
        return this.exchangesService.findAll();
    }
    async findById(id) {
        return this.exchangesService.findById(id);
    }
    async create(exchangeDto, user) {
        return this.exchangesService.create(exchangeDto, user.userId);
    }
    async update(id, exchangeDto, user) {
        return this.exchangesService.update(id, exchangeDto, user.userId);
    }
    async delete(id) {
        return this.exchangesService.delete(id);
    }
};
exports.ExchangesController = ExchangesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os câmbios', description: 'Retorna uma lista de todos os câmbios cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de câmbios retornada com sucesso', type: [Exchanges_1.Exchanges] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar câmbio por ID', description: 'Retorna um câmbio pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do câmbio', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Câmbio encontrado com sucesso', type: Exchanges_1.Exchanges }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Câmbio não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Criar novo câmbio', description: 'Cria um novo câmbio com os dados fornecidos' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Câmbio criado com sucesso', type: Exchanges_1.Exchanges }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [exchange_dto_1.CreateExchangeDto, Object]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar câmbio', description: 'Atualiza os dados de um câmbio existente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do câmbio', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Câmbio atualizado com sucesso', type: Exchanges_1.Exchanges }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Câmbio não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, exchange_dto_1.UpdateExchangeDto, Object]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Remover câmbio', description: 'Remove um câmbio do sistema' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do câmbio', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Câmbio removido com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Câmbio não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "delete", null);
exports.ExchangesController = ExchangesController = __decorate([
    (0, swagger_1.ApiTags)('Câmbios'),
    (0, common_1.Controller)('api/exchanges'),
    __metadata("design:paramtypes", [exchanges_1.ExchangesService])
], ExchangesController);
//# sourceMappingURL=exchanges.js.map