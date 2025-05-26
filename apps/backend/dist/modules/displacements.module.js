"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DisplacementsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const Displacements_1 = require("../models/entities/Displacements");
const displacements_1 = require("../service/displacements");
const displacements_2 = require("../controller/displacements");
let DisplacementsModule = class DisplacementsModule {
};
exports.DisplacementsModule = DisplacementsModule;
exports.DisplacementsModule = DisplacementsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([Displacements_1.Displacements])],
        providers: [displacements_1.DisplacementsService],
        controllers: [displacements_2.DisplacementsController],
    })
], DisplacementsModule);
//# sourceMappingURL=displacements.module.js.map