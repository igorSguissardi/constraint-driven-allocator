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
exports.Requests = void 0;
const typeorm_1 = require("typeorm");
const Cars_1 = require("./Cars");
const Displacements_1 = require("./Displacements");
const Emissions_1 = require("./Emissions");
const Engines_1 = require("./Engines");
const Exchanges_1 = require("./Exchanges");
const Powers_1 = require("./Powers");
const Projects_1 = require("./Projects");
const Tests_1 = require("./Tests");
const Users_1 = require("./Users");
let Requests = class Requests {
    id;
    workingDays;
    description;
    phase;
    classification;
    carbody;
    local;
    destructive;
    createdAt;
    updatedAt;
    simulacaoVirtual;
    simulacaoFisica;
    testeBancada;
    car;
    displacement;
    emission;
    engine;
    exchange;
    power;
    project;
    test;
    user;
};
exports.Requests = Requests;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Requests.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("integer", { name: "working_days", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "workingDays", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { name: "description", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)("integer", { name: "phase", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "phase", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "classification", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "classification", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "carbody", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "carbody", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "local", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "local", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "destructive", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "destructive", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "updated_at", nullable: true }),
    __metadata("design:type", Object)
], Requests.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "simulacao_virtual", nullable: true, default: false }),
    __metadata("design:type", Object)
], Requests.prototype, "simulacaoVirtual", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "simulacao_fisica", nullable: true, default: false }),
    __metadata("design:type", Object)
], Requests.prototype, "simulacaoFisica", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "teste_bancada", nullable: true, default: false }),
    __metadata("design:type", Object)
], Requests.prototype, "testeBancada", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Cars_1.Cars, (cars) => cars.requests, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)([{ name: "car_id", referencedColumnName: "id" }]),
    __metadata("design:type", Object)
], Requests.prototype, "car", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Displacements_1.Displacements, (displacements) => displacements.requests),
    (0, typeorm_1.JoinColumn)([{ name: "displacement_id", referencedColumnName: "id" }]),
    __metadata("design:type", Displacements_1.Displacements)
], Requests.prototype, "displacement", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Emissions_1.Emissions, (emissions) => emissions.requests),
    (0, typeorm_1.JoinColumn)([{ name: "emission_id", referencedColumnName: "id" }]),
    __metadata("design:type", Emissions_1.Emissions)
], Requests.prototype, "emission", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Engines_1.Engines, (engines) => engines.requests),
    (0, typeorm_1.JoinColumn)([{ name: "engine_id", referencedColumnName: "id" }]),
    __metadata("design:type", Engines_1.Engines)
], Requests.prototype, "engine", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Exchanges_1.Exchanges, (exchanges) => exchanges.requests),
    (0, typeorm_1.JoinColumn)([{ name: "exchange_id", referencedColumnName: "id" }]),
    __metadata("design:type", Exchanges_1.Exchanges)
], Requests.prototype, "exchange", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Powers_1.Powers, (powers) => powers.requests),
    (0, typeorm_1.JoinColumn)([{ name: "power_id", referencedColumnName: "id" }]),
    __metadata("design:type", Powers_1.Powers)
], Requests.prototype, "power", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Projects_1.Projects, (projects) => projects.requests),
    (0, typeorm_1.JoinColumn)([{ name: "project_id", referencedColumnName: "id" }]),
    __metadata("design:type", Projects_1.Projects)
], Requests.prototype, "project", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Tests_1.Tests, (tests) => tests.requests),
    (0, typeorm_1.JoinColumn)([{ name: "test_id", referencedColumnName: "id" }]),
    __metadata("design:type", Tests_1.Tests)
], Requests.prototype, "test", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Users_1.Users, (users) => users.requests),
    (0, typeorm_1.JoinColumn)([{ name: "user_id", referencedColumnName: "id" }]),
    __metadata("design:type", Users_1.Users)
], Requests.prototype, "user", void 0);
exports.Requests = Requests = __decorate([
    (0, typeorm_1.Index)("requests_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("requests", { schema: "public" })
], Requests);
//# sourceMappingURL=Requests.js.map