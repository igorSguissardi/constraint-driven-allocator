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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const users_1 = require("../service/users");
let UsersController = class UsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    async findAll() {
        console.log('Buscando todos os usuários');
        return this.usersService.findAll();
    }
    async create(body) {
        console.log('Criando usuário com dados:', { ...body, password: '[HIDDEN]' });
        return this.usersService.create(body);
    }
    async update(id, body) {
        console.log(`Atualizando usuário ${id} com dados:`, { ...body, password: body.password ? '[HIDDEN]' : undefined });
        return this.usersService.update(id, body);
    }
    async remove(id) {
        console.log(`Desativando usuário ${id}`);
        const result = await this.usersService.remove(id);
        if (!result) {
            throw new common_1.NotFoundException(`Usuário com ID ${id} não encontrado ou já inativo`);
        }
        return result;
    }
    async findInactive() {
        console.log('Buscando usuários inativos');
        return this.usersService.findInactive();
    }
    async reactivate(id) {
        console.log(`Reativando usuário ${id}`);
        const result = await this.usersService.reactivate(id);
        if (!result) {
            throw new common_1.NotFoundException(`Usuário com ID ${id} não encontrado ou já ativo`);
        }
        return result;
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os usuários', description: 'Retorna uma lista de todos os usuários cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de usuários retornada com sucesso' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Criar novo usuário',
        description: 'Cria um novo usuário com os dados fornecidos'
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Usuário criado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos fornecidos' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Atualizar usuário',
        description: 'Atualiza os dados de um usuário existente'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do usuário', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Usuário atualizado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Usuário não encontrado' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos fornecidos' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Desativar usuário',
        description: 'Desativa um usuário do sistema (soft delete)'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do usuário', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Usuário desativado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Usuário não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('inactive'),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar usuários inativos',
        description: 'Retorna uma lista de todos os usuários desativados'
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de usuários inativos retornada com sucesso' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findInactive", null);
__decorate([
    (0, common_1.Patch)(':id/reactivate'),
    (0, swagger_1.ApiOperation)({
        summary: 'Reativar usuário',
        description: 'Reativa um usuário previamente desativado'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do usuário', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Usuário reativado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Usuário não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "reactivate", null);
exports.UsersController = UsersController = __decorate([
    (0, swagger_1.ApiTags)('Usuários'),
    (0, common_1.Controller)('api/users'),
    __metadata("design:paramtypes", [users_1.UsersService])
], UsersController);
//# sourceMappingURL=users.js.map