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
exports.UpdatePowerDto = exports.CreatePowerDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreatePowerDto {
    name;
    status;
    userId;
}
exports.CreatePowerDto = CreatePowerDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome da potência',
        example: '110 cv',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome não pode estar vazio' }),
    (0, class_validator_1.IsString)({ message: 'O nome deve ser uma string' }),
    __metadata("design:type", String)
], CreatePowerDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status da potência (ativo/inativo)',
        default: true,
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'O status deve ser um booleano' }),
    __metadata("design:type", Boolean)
], CreatePowerDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do usuário que cadastrou a potência',
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePowerDto.prototype, "userId", void 0);
class UpdatePowerDto {
    name;
    status;
    userId;
}
exports.UpdatePowerDto = UpdatePowerDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Nome da potência',
        example: '115 cv',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O nome deve ser uma string' }),
    __metadata("design:type", String)
], UpdatePowerDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status da potência (ativo/inativo)',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'O status deve ser um booleano' }),
    __metadata("design:type", Boolean)
], UpdatePowerDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do usuário que atualizou a potência',
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdatePowerDto.prototype, "userId", void 0);
//# sourceMappingURL=power.dto.js.map