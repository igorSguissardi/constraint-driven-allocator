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
exports.UpdateRequestAreaDto = exports.CreateRequestAreaDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateRequestAreaDto {
    name;
}
exports.CreateRequestAreaDto = CreateRequestAreaDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome da área de requisição',
        example: 'Engenharia',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome da área não pode estar vazio' }),
    (0, class_validator_1.IsString)({ message: 'O nome da área deve ser uma string' }),
    __metadata("design:type", String)
], CreateRequestAreaDto.prototype, "name", void 0);
class UpdateRequestAreaDto {
    name;
}
exports.UpdateRequestAreaDto = UpdateRequestAreaDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Nome da área de requisição',
        example: 'Engenharia de Motores',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'O nome da área deve ser uma string' }),
    __metadata("design:type", String)
], UpdateRequestAreaDto.prototype, "name", void 0);
//# sourceMappingURL=request-area.dto.js.map