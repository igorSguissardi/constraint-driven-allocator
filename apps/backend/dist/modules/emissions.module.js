"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmissionsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const Emissions_1 = require("../models/entities/Emissions");
const emissions_1 = require("../service/emissions");
const emissions_2 = require("../controller/emissions");
let EmissionsModule = class EmissionsModule {
};
exports.EmissionsModule = EmissionsModule;
exports.EmissionsModule = EmissionsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([Emissions_1.Emissions])],
        providers: [emissions_1.EmissionsService],
        controllers: [emissions_2.EmissionsController],
    })
], EmissionsModule);
//# sourceMappingURL=emissions.module.js.map