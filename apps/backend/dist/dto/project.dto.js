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
exports.UpdateProjectDto = exports.CreateProjectDto = exports.ProjectRelationshipDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class ProjectRelationshipDto {
    id;
}
exports.ProjectRelationshipDto = ProjectRelationshipDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID do item relacionado (motor, cilindrada, potência, câmbio ou emissão)',
        example: 1,
    }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectRelationshipDto.prototype, "id", void 0);
class CreateProjectDto {
    name;
    model;
    startInvestigationTime;
    endInvestigationTime;
    phasesTime;
    status;
    local;
    userId;
    engines;
    displacements;
    powers;
    exchanges;
    emissions;
}
exports.CreateProjectDto = CreateProjectDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome do projeto',
        example: 'Projeto T-Cross 2026',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome do projeto não pode estar vazio' }),
    (0, class_validator_1.IsString)({ message: 'O nome do projeto deve ser uma string' }),
    __metadata("design:type", String)
], CreateProjectDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Modelo do veículo',
        example: 'T-Cross',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O modelo não pode estar vazio' }),
    (0, class_validator_1.IsString)({ message: 'O modelo deve ser uma string' }),
    __metadata("design:type", String)
], CreateProjectDto.prototype, "model", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Data de início da investigação',
        example: '2025-01-15T00:00:00.000Z',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'A data de início deve ser uma data válida' }),
    __metadata("design:type", String)
], CreateProjectDto.prototype, "startInvestigationTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Data de fim da investigação',
        example: '2025-07-15T00:00:00.000Z',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'A data de fim deve ser uma data válida' }),
    __metadata("design:type", String)
], CreateProjectDto.prototype, "endInvestigationTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Tempo das fases do projeto (array de números)',
        example: '[30, 45, 60, 30]',
        type: [Number],
    }),
    (0, class_validator_1.IsArray)({ message: 'O tempo das fases deve ser um array' }),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Array)
], CreateProjectDto.prototype, "phasesTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status do projeto',
        example: true,
        default: true
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'O status deve ser um booleano' }),
    __metadata("design:type", Boolean)
], CreateProjectDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Local do projeto',
        example: 'São Bernardo do Campo',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O local deve ser uma string' }),
    __metadata("design:type", String)
], CreateProjectDto.prototype, "local", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do usuário responsável pelo projeto',
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'O ID do usuário deve ser um número' }),
    __metadata("design:type", Number)
], CreateProjectDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs dos motores associados ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 2 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'Os motores devem ser um array' }),
    __metadata("design:type", Array)
], CreateProjectDto.prototype, "engines", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das cilindradas associadas ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 2 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'As cilindradas devem ser um array' }),
    __metadata("design:type", Array)
], CreateProjectDto.prototype, "displacements", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das potências associadas ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 2 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'As potências devem ser um array' }),
    __metadata("design:type", Array)
], CreateProjectDto.prototype, "powers", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs dos câmbios associados ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 2 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'Os câmbios devem ser um array' }),
    __metadata("design:type", Array)
], CreateProjectDto.prototype, "exchanges", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das emissões associadas ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 2 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'As emissões devem ser um array' }),
    __metadata("design:type", Array)
], CreateProjectDto.prototype, "emissions", void 0);
class UpdateProjectDto {
    name;
    model;
    startInvestigationTime;
    endInvestigationTime;
    phasesTime;
    status;
    local;
    userId;
    engines;
    displacements;
    powers;
    exchanges;
    emissions;
}
exports.UpdateProjectDto = UpdateProjectDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Nome do projeto',
        example: 'Projeto T-Cross 2027 (atualizado)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O nome do projeto deve ser uma string' }),
    __metadata("design:type", String)
], UpdateProjectDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Modelo do veículo',
        example: 'T-Cross',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O modelo deve ser uma string' }),
    __metadata("design:type", String)
], UpdateProjectDto.prototype, "model", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Data de início da investigação',
        example: '2025-01-15T00:00:00.000Z',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'A data de início deve ser uma data válida' }),
    __metadata("design:type", String)
], UpdateProjectDto.prototype, "startInvestigationTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Data de fim da investigação',
        example: '2025-08-15T00:00:00.000Z',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'A data de fim deve ser uma data válida' }),
    __metadata("design:type", String)
], UpdateProjectDto.prototype, "endInvestigationTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tempo das fases do projeto (array de números)',
        example: '[30, 45, 60, 30]',
        type: [Number],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'O tempo das fases deve ser um array' }),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Array)
], UpdateProjectDto.prototype, "phasesTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status do projeto',
        example: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'O status deve ser um booleano' }),
    __metadata("design:type", Boolean)
], UpdateProjectDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Local do projeto',
        example: 'São José dos Pinhais',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O local deve ser uma string' }),
    __metadata("design:type", String)
], UpdateProjectDto.prototype, "local", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do usuário responsável pelo projeto',
        example: 2,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'O ID do usuário deve ser um número' }),
    __metadata("design:type", Number)
], UpdateProjectDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs dos motores associados ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 3 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'Os motores devem ser um array' }),
    __metadata("design:type", Array)
], UpdateProjectDto.prototype, "engines", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das cilindradas associadas ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 2 }, { id: 3 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'As cilindradas devem ser um array' }),
    __metadata("design:type", Array)
], UpdateProjectDto.prototype, "displacements", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das potências associadas ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 2 }, { id: 3 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'As potências devem ser um array' }),
    __metadata("design:type", Array)
], UpdateProjectDto.prototype, "powers", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs dos câmbios associados ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 3 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'Os câmbios devem ser um array' }),
    __metadata("design:type", Array)
], UpdateProjectDto.prototype, "exchanges", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'IDs das emissões associadas ao projeto',
        type: [ProjectRelationshipDto],
        example: [{ id: 1 }, { id: 2 }],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'As emissões devem ser um array' }),
    __metadata("design:type", Array)
], UpdateProjectDto.prototype, "emissions", void 0);
//# sourceMappingURL=project.dto.js.map