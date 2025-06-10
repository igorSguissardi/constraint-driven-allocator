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
exports.UpdateCarDto = exports.CreateCarDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateCarDto {
    displacementId;
    emissionId;
    engineId;
    exchangeId;
    powerId;
    projectId;
    phase;
    classification;
    qtd;
    testIds;
}
exports.CreateCarDto = CreateCarDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID da cilindrada' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "displacementId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID da emissão' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "emissionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID do motor' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "engineId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID do câmbio' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "exchangeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID da potência' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "powerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID do projeto' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'Fase do projeto' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "phase", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'A', description: 'Classificação do carro' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateCarDto.prototype, "classification", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 5, description: 'Quantidade de carros' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "qtd", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das requests (demandas) a serem associadas ao carro',
        example: [1, 2, 3],
        type: [Number]
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], CreateCarDto.prototype, "testIds", void 0);
class UpdateCarDto {
    displacementId;
    emissionId;
    engineId;
    exchangeId;
    powerId;
    projectId;
    phase;
    classification;
    qtd;
    testIds;
}
exports.UpdateCarDto = UpdateCarDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'ID da cilindrada' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "displacementId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'ID da emissão' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "emissionId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'ID do motor' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "engineId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'ID do câmbio' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "exchangeId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'ID da potência' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "powerId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'ID do projeto' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1, description: 'Fase do projeto' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "phase", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'A', description: 'Classificação do carro' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCarDto.prototype, "classification", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 5, description: 'Quantidade de carros' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateCarDto.prototype, "qtd", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das requests (demandas) a serem associadas ao carro',
        example: [1, 2, 3],
        type: [Number]
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], UpdateCarDto.prototype, "testIds", void 0);
//# sourceMappingURL=car.dto.js.map