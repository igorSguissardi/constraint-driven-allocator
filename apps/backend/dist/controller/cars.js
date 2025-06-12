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
exports.CarsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cars_1 = require("../service/cars");
const car_dto_1 = require("../dto/car.dto");
const multiple_cars_dto_1 = require("../dto/multiple-cars.dto");
const jwt_auth_guard_1 = require("../modules/jwt-auth.guard");
const roles_guard_1 = require("../modules/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
let CarsController = class CarsController {
    carsService;
    constructor(carsService) {
        this.carsService = carsService;
    }
    findAll() {
        return this.carsService.findAll();
    }
    findByProjectId(projectId) {
        return this.carsService.findByProjectId(projectId);
    }
    findById(id) {
        return this.carsService.findById(id);
    }
    create(dto) {
        return this.carsService.create(dto);
    }
    createMultiple(dto) {
        return this.carsService.createMultiple(dto);
    }
    update(id, dto) {
        return this.carsService.update(id, dto);
    }
    remove(id) {
        return this.carsService.remove(id);
    }
    findTestsByCarId(id) {
        return this.carsService.findTestsByCarId(id);
    }
    findRequestsByCarId(id) {
        return this.carsService.findRequestsByCarId(id);
    }
    uncoupleRequestFromCar(carId, requestId) {
        console.log(`Desacoplando request ${requestId} do carro ${carId}`);
        return this.carsService.uncoupleRequestFromCar(carId, requestId);
    }
    coupleRequestFromCar(carId, requestId) {
        return this.carsService.coupleRequestFromCar(carId, requestId);
    }
};
exports.CarsController = CarsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os carros', description: 'Retorna uma lista de todos os carros cadastrados' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de carros retornada com sucesso' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('project/:projectId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar carros por projeto',
        description: 'Retorna uma lista de todos os carros associados a um projeto específico'
    }),
    (0, swagger_1.ApiParam)({ name: 'projectId', description: 'ID do projeto', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de carros do projeto retornada com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Projeto não encontrado' }),
    __param(0, (0, common_1.Param)('projectId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "findByProjectId", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar carro por ID', description: 'Retorna um carro pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do carro', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Carro encontrado com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Carro não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Criar novo carro',
        description: 'Cria um novo carro com os dados fornecidos e associa aos testes especificados'
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Carro criado com sucesso e relacionamentos com testes estabelecidos' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos ou relacionamentos não encontrados' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [car_dto_1.CreateCarDto]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('batch'),
    (0, swagger_1.ApiOperation)({
        summary: 'Criar múltiplos carros',
        description: 'Cria vários carros em uma única operação para melhor performance'
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Carros criados com sucesso e relacionamentos com testes estabelecidos' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos ou relacionamentos não encontrados' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [multiple_cars_dto_1.CreateMultipleCarsDto]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "createMultiple", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Atualizar carro',
        description: 'Atualiza os dados de um carro existente e seus relacionamentos com testes'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do carro', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Carro atualizado com sucesso e relacionamentos atualizados' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Carro não encontrado' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados inválidos ou relacionamentos não encontrados' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, car_dto_1.UpdateCarDto]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(1, 2, 3),
    (0, swagger_1.ApiOperation)({ summary: 'Remover carro', description: 'Remove um carro com base no ID fornecido' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do carro', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Carro removido com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Carro não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)(':id/tests'),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os testes de um carro', description: 'Retorna todos os testes associados a um carro pelo seu ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do carro', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de testes retornada com sucesso' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "findTestsByCarId", null);
__decorate([
    (0, common_1.Get)(':id/requests'),
    (0, swagger_1.ApiOperation)({
        summary: 'Buscar demandas de teste do carro',
        description: 'Retorna todas as demandas de teste associadas a um carro específico'
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID do carro', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de demandas de teste retornada com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Carro não encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "findRequestsByCarId", null);
__decorate([
    (0, common_1.Get)(':carId/uncouple-request/:requestId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Desacoplar demanda de teste do carro',
        description: 'Remove a associação entre uma demanda de teste e um carro'
    }),
    (0, swagger_1.ApiParam)({ name: 'carId', description: 'ID do carro', type: 'number' }),
    (0, swagger_1.ApiParam)({ name: 'requestId', description: 'ID da demanda de teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Demanda desacoplada com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Carro ou demanda não encontrada' }),
    __param(0, (0, common_1.Param)('carId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('requestId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "uncoupleRequestFromCar", null);
__decorate([
    (0, common_1.Get)(':carId/couple-request/:requestId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Acoplar demanda de teste do carro',
        description: 'Acopla a associação entre uma demanda de teste e um carro'
    }),
    (0, swagger_1.ApiParam)({ name: 'carId', description: 'ID do carro', type: 'number' }),
    (0, swagger_1.ApiParam)({ name: 'requestId', description: 'ID da demanda de teste', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Demanda acoplada com sucesso' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Carro ou demanda não encontrada' }),
    __param(0, (0, common_1.Param)('carId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('requestId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], CarsController.prototype, "coupleRequestFromCar", null);
exports.CarsController = CarsController = __decorate([
    (0, swagger_1.ApiTags)('Carros'),
    (0, common_1.Controller)('api/cars'),
    __metadata("design:paramtypes", [cars_1.CarsService])
], CarsController);
//# sourceMappingURL=cars.js.map