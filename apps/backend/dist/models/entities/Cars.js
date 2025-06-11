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
exports.Cars = void 0;
const typeorm_1 = require("typeorm");
const Displacements_1 = require("./Displacements");
const Emissions_1 = require("./Emissions");
const Engines_1 = require("./Engines");
const Exchanges_1 = require("./Exchanges");
const Powers_1 = require("./Powers");
const Projects_1 = require("./Projects");
const Requests_1 = require("./Requests");
const TestsCar_1 = require("./TestsCar");
let Cars = class Cars {
    id;
    phase;
    classification;
    qtd;
    createdAt;
    displacement;
    emission;
    engine;
    exchange;
    power;
    project;
    requests;
    testsCars;
};
exports.Cars = Cars;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Cars.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("integer", { name: "phase", nullable: true }),
    __metadata("design:type", Object)
], Cars.prototype, "phase", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "classification", nullable: true }),
    __metadata("design:type", Object)
], Cars.prototype, "classification", void 0);
__decorate([
    (0, typeorm_1.Column)("integer", { name: "qtd", nullable: true }),
    __metadata("design:type", Object)
], Cars.prototype, "qtd", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Cars.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Displacements_1.Displacements, (displacements) => displacements.cars),
    (0, typeorm_1.JoinColumn)([{ name: "displacement_id", referencedColumnName: "id" }]),
    __metadata("design:type", Displacements_1.Displacements)
], Cars.prototype, "displacement", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Emissions_1.Emissions, (emissions) => emissions.cars),
    (0, typeorm_1.JoinColumn)([{ name: "emission_id", referencedColumnName: "id" }]),
    __metadata("design:type", Emissions_1.Emissions)
], Cars.prototype, "emission", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Engines_1.Engines, (engines) => engines.cars),
    (0, typeorm_1.JoinColumn)([{ name: "engine_id", referencedColumnName: "id" }]),
    __metadata("design:type", Engines_1.Engines)
], Cars.prototype, "engine", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Exchanges_1.Exchanges, (exchanges) => exchanges.cars),
    (0, typeorm_1.JoinColumn)([{ name: "exchange_id", referencedColumnName: "id" }]),
    __metadata("design:type", Exchanges_1.Exchanges)
], Cars.prototype, "exchange", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Powers_1.Powers, (powers) => powers.cars),
    (0, typeorm_1.JoinColumn)([{ name: "power_id", referencedColumnName: "id" }]),
    __metadata("design:type", Powers_1.Powers)
], Cars.prototype, "power", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Projects_1.Projects, (projects) => projects.cars),
    (0, typeorm_1.JoinColumn)([{ name: "project_id", referencedColumnName: "id" }]),
    __metadata("design:type", Projects_1.Projects)
], Cars.prototype, "project", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.car),
    __metadata("design:type", Array)
], Cars.prototype, "requests", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => TestsCar_1.TestsCar, (testsCar) => testsCar.car),
    __metadata("design:type", Array)
], Cars.prototype, "testsCars", void 0);
exports.Cars = Cars = __decorate([
    (0, typeorm_1.Index)("cars_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("cars", { schema: "public" })
], Cars);
//# sourceMappingURL=Cars.js.map