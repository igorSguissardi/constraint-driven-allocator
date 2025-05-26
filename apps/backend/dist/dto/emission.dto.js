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
exports.UpdateEmissionDto = exports.CreateEmissionDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateEmissionDto {
    name;
    status;
    userId;
}
exports.CreateEmissionDto = CreateEmissionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome do padrão de emissão',
        example: 'Euro 6',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome não pode estar vazio' }),
    (0, class_validator_1.IsString)({ message: 'O nome deve ser uma string' }),
    __metadata("design:type", String)
], CreateEmissionDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status do padrão de emissão (ativo/inativo)',
        default: true,
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'O status deve ser um booleano' }),
    __metadata("design:type", Boolean)
], CreateEmissionDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do usuário que cadastrou o padrão de emissão',
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmissionDto.prototype, "userId", void 0);
class UpdateEmissionDto {
    name;
    status;
    userId;
}
exports.UpdateEmissionDto = UpdateEmissionDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Nome do padrão de emissão',
        example: 'Euro 6d',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O nome deve ser uma string' }),
    __metadata("design:type", String)
], UpdateEmissionDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status do padrão de emissão (ativo/inativo)',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'O status deve ser um booleano' }),
    __metadata("design:type", Boolean)
], UpdateEmissionDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do usuário que atualizou o padrão de emissão',
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateEmissionDto.prototype, "userId", void 0);
//# sourceMappingURL=emission.dto.js.map