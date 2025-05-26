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
exports.ProjectsController = void 0;
const common_1 = require("@nestjs/common");
const projects_1 = require("../service/projects");
const Projects_1 = require("../models/entities/Projects");
const project_dto_1 = require("../dto/project.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../modules/jwt-auth.guard");
const roles_guard_1 = require("../modules/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
const user_decorator_1 = require("../decorators/user.decorator");
let ProjectsController = class ProjectsController {
    projectsService;
    constructor(projectsService) {
        this.projectsService = projectsService;
    }
    async findAll() {
        return this.projectsService.findAll();
    }
    async findById(id) {
        return this.projectsService.findById(id);
    }
    async create(projectDto, user) {
        return this.projectsService.create(projectDto, user.userId);
    }
    async update(id, projectDto, user) {
        return this.projectsService.update(id, projectDto, user.userId);
    }
    async delete(id) {
        await this.projectsService.delete(id);
        return { message: 'Projeto removido com sucesso' };
    }
    async getProjectConstraints(id) {
        return this.projectsService.getProjectConstraints(id);
    }
};
exports.ProjectsController = ProjectsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar todos os projetos',
        description: 'Retorna uma lista de todos os projetos cadastrados com seus relacionamentos'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Lista de projetos retornada com sucesso',
        type: [Projects_1.Projects]
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProjectsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Buscar projeto por ID',
        description: 'Retorna um projeto pelo seu ID com todos os seus relacionamentos'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do projeto', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Projeto encontrado com sucesso', type: Projects_1.Projects }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Projeto não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ProjectsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({
        summary: 'Criar novo projeto',
        description: 'Cria um novo projeto com os dados fornecidos, incluindo seus relacionamentos com motores, cilindradas, potências, câmbios e emissões'
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Projeto criado com sucesso', type: Projects_1.Projects }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [project_dto_1.CreateProjectDto, Object]),
    __metadata("design:returntype", Promise)
], ProjectsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({
        summary: 'Atualizar projeto',
        description: 'Atualiza os dados de um projeto existente, incluindo seus relacionamentos'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do projeto', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Projeto atualizado com sucesso', type: Projects_1.Projects }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Projeto não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, project_dto_1.UpdateProjectDto, Object]),
    __metadata("design:returntype", Promise)
], ProjectsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2),
    (0, swagger_1.ApiOperation)({
        summary: 'Remover projeto',
        description: 'Remove um projeto do sistema, incluindo todos seus relacionamentos'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do projeto', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Projeto removido com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Projeto não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ProjectsController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(':id/constraints'),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar restrições do projeto',
        description: 'Retorna todas as restrições associadas a um projeto específico: engines, displacements, powers, exchanges e emissions'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do projeto', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Restrições do projeto retornadas com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Projeto não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ProjectsController.prototype, "getProjectConstraints", null);
exports.ProjectsController = ProjectsController = __decorate([
    (0, swagger_1.ApiTags)('Projetos'),
    (0, common_1.Controller)('api/projects'),
    __metadata("design:paramtypes", [projects_1.ProjectsService])
], ProjectsController);
//# sourceMappingURL=projects.js.map