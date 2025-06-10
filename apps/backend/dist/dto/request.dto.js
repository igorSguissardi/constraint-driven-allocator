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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateRequestDto = exports.CreateRequestDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateRequestDto {
    testId;
    projectId;
    workingDays;
    description;
    phase;
    classification;
    carbody;
    local;
    engineId;
    displacementId;
    powerId;
    exchangeId;
    emissionId;
    destructive;
    carId;
    simulacaoVirtual;
    simulacaoFisica;
    testeBancada;
}
exports.CreateRequestDto = CreateRequestDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID do teste relacionado', example: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "testId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID do projeto relacionado', example: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dias úteis necessários', example: 10 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "workingDays", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Descrição da demanda de teste', example: 'Teste de desempenho do motor XYZ' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRequestDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Fase do projeto', example: 2 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "phase", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Classificação', example: 'A' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRequestDto.prototype, "classification", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Carroceria', example: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRequestDto.prototype, "carbody", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Local', example: 'São Bernardo do Campo' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRequestDto.prototype, "local", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do motor', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "engineId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID da cilindrada', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "displacementId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID da potência', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "powerId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do câmbio', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "exchangeId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID da emissão', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "emissionId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'É destrutivo?', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRequestDto.prototype, "destructive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do carro associado', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "carId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Simulação Virtual', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRequestDto.prototype, "simulacaoVirtual", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Simulação Física', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRequestDto.prototype, "simulacaoFisica", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Teste de Bancada', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRequestDto.prototype, "testeBancada", void 0);
class UpdateRequestDto {
    testId;
    projectId;
    workingDays;
    description;
    phase;
    classification;
    carbody;
    local;
    engineId;
    displacementId;
    powerId;
    exchangeId;
    emissionId;
    destructive;
    carId;
    simulacaoVirtual;
    simulacaoFisica;
    testeBancada;
}
exports.UpdateRequestDto = UpdateRequestDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do teste relacionado', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "testId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do projeto relacionado', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Dias úteis necessários', example: 10 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "workingDays", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Descrição da demanda de teste', example: 'Teste de desempenho do motor XYZ' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateRequestDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Fase do projeto', example: 2 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "phase", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Classificação', example: 'A' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateRequestDto.prototype, "classification", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Carroceria', example: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateRequestDto.prototype, "carbody", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Local', example: 'São Bernardo do Campo' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateRequestDto.prototype, "local", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do motor', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "engineId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID da cilindrada', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "displacementId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID da potência', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "powerId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do câmbio', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "exchangeId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID da emissão', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "emissionId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'É destrutivo?', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateRequestDto.prototype, "destructive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID do carro associado', example: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateRequestDto.prototype, "carId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Simulação Virtual', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateRequestDto.prototype, "simulacaoVirtual", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Simulação Física', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateRequestDto.prototype, "simulacaoFisica", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Teste de Bancada', example: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateRequestDto.prototype, "testeBancada", void 0);
//# sourceMappingURL=request.dto.js.map