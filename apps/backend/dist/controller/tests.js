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
exports.TestsController = void 0;
const common_1 = require("@nestjs/common");
const tests_1 = require("../service/tests");
const Tests_1 = require("../models/entities/Tests");
const test_dto_1 = require("../dto/test.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../modules/jwt-auth.guard");
const roles_guard_1 = require("../modules/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
let TestsController = class TestsController {
    testsService;
    constructor(testsService) {
        this.testsService = testsService;
    }
    async findAll() {
        return this.testsService.findAll();
    }
    async findById(id) {
        return this.testsService.findById(id);
    }
    async create(testDto) {
        return this.testsService.create(testDto);
    }
    async update(id, testDto) {
        return this.testsService.update(id, testDto);
    }
    async delete(id) {
        return this.testsService.delete(id);
    }
};
exports.TestsController = TestsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os testes', description: 'Retorna uma lista de todos os testes cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de testes retornada com sucesso', type: [Tests_1.Tests] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TestsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar teste por ID', description: 'Retorna um teste pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Teste encontrado com sucesso', type: Tests_1.Tests }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Teste não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TestsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Criar novo teste', description: 'Cria um novo teste com os dados fornecidos' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Teste criado com sucesso', type: Tests_1.Tests }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [test_dto_1.CreateTestDto]),
    __metadata("design:returntype", Promise)
], TestsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar teste', description: 'Atualiza os dados de um teste existente' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Teste atualizado com sucesso', type: Tests_1.Tests }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Teste não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, test_dto_1.UpdateTestDto]),
    __metadata("design:returntype", Promise)
], TestsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({ summary: 'Remover teste', description: 'Remove um teste do sistema' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Teste removido com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Teste não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TestsController.prototype, "delete", null);
exports.TestsController = TestsController = __decorate([
    (0, swagger_1.ApiTags)('Testes'),
    (0, common_1.Controller)('api/tests'),
    __metadata("design:paramtypes", [tests_1.TestsService])
], TestsController);
//# sourceMappingURL=tests.js.map