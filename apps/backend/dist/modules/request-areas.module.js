"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestAreasModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const RequestAreas_1 = require("../models/entities/RequestAreas");
const request_areas_1 = require("../controller/request-areas");
const request_areas_2 = require("../service/request-areas");
let RequestAreasModule = class RequestAreasModule {
};
exports.RequestAreasModule = RequestAreasModule;
exports.RequestAreasModule = RequestAreasModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([RequestAreas_1.RequestAreas])],
        controllers: [request_areas_1.RequestAreasController],
        providers: [request_areas_2.RequestAreasService],
        exports: [request_areas_2.RequestAreasService],
    })
], RequestAreasModule);
//# sourceMappingURL=request-areas.module.js.map