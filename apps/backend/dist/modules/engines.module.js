"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnginesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const Engines_1 = require("../models/entities/Engines");
const engines_1 = require("../service/engines");
const engines_2 = require("../controller/engines");
let EnginesModule = class EnginesModule {
};
exports.EnginesModule = EnginesModule;
exports.EnginesModule = EnginesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([Engines_1.Engines])],
        providers: [engines_1.EnginesService],
        controllers: [engines_2.EnginesController],
    })
], EnginesModule);
//# sourceMappingURL=engines.module.js.map