"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const Cars_1 = require("../models/entities/Cars");
const TestsCar_1 = require("../models/entities/TestsCar");
const Tests_1 = require("../models/entities/Tests");
const Displacements_1 = require("../models/entities/Displacements");
const Emissions_1 = require("../models/entities/Emissions");
const Engines_1 = require("../models/entities/Engines");
const Exchanges_1 = require("../models/entities/Exchanges");
const Powers_1 = require("../models/entities/Powers");
const Projects_1 = require("../models/entities/Projects");
const cars_1 = require("../service/cars");
const cars_2 = require("../controller/cars");
const Requests_1 = require("../models/entities/Requests");
let CarsModule = class CarsModule {
};
exports.CarsModule = CarsModule;
exports.CarsModule = CarsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([
                Cars_1.Cars,
                TestsCar_1.TestsCar,
                Tests_1.Tests,
                Displacements_1.Displacements,
                Emissions_1.Emissions,
                Engines_1.Engines,
                Exchanges_1.Exchanges,
                Powers_1.Powers,
                Projects_1.Projects,
                Requests_1.Requests
            ])],
        providers: [cars_1.CarsService],
        controllers: [cars_2.CarsController],
        exports: [cars_1.CarsService],
    })
], CarsModule);
//# sourceMappingURL=cars.module.js.map