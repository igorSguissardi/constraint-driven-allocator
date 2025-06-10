"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const Requests_1 = require("../models/entities/Requests");
const Tests_1 = require("../models/entities/Tests");
const Projects_1 = require("../models/entities/Projects");
const Engines_1 = require("../models/entities/Engines");
const Displacements_1 = require("../models/entities/Displacements");
const Powers_1 = require("../models/entities/Powers");
const Exchanges_1 = require("../models/entities/Exchanges");
const Emissions_1 = require("../models/entities/Emissions");
const Users_1 = require("../models/entities/Users");
const Cars_1 = require("../models/entities/Cars");
const requests_1 = require("../controller/requests");
const requests_2 = require("../service/requests");
let RequestsModule = class RequestsModule {
};
exports.RequestsModule = RequestsModule;
exports.RequestsModule = RequestsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([
                Requests_1.Requests,
                Tests_1.Tests,
                Projects_1.Projects,
                Engines_1.Engines,
                Displacements_1.Displacements,
                Powers_1.Powers,
                Exchanges_1.Exchanges,
                Emissions_1.Emissions,
                Users_1.Users,
                Cars_1.Cars
            ])],
        controllers: [requests_1.RequestsController],
        providers: [requests_2.RequestsService],
        exports: [requests_2.RequestsService],
    })
], RequestsModule);
//# sourceMappingURL=requests.module.js.map