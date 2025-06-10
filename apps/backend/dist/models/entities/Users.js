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
exports.Users = void 0;
const typeorm_1 = require("typeorm");
const Displacements_1 = require("./Displacements");
const Emissions_1 = require("./Emissions");
const Engines_1 = require("./Engines");
const Exchanges_1 = require("./Exchanges");
const Powers_1 = require("./Powers");
const Projects_1 = require("./Projects");
const Requests_1 = require("./Requests");
const RequestAreas_1 = require("./RequestAreas");
let Users = class Users {
    id;
    name;
    email;
    password;
    role;
    createdAt;
    active;
    displacements;
    emissions;
    engines;
    exchanges;
    powers;
    projects;
    requests;
    requestArea;
};
exports.Users = Users;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Users.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "name", nullable: false }),
    __metadata("design:type", String)
], Users.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "email", nullable: false, unique: true }),
    __metadata("design:type", String)
], Users.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "password", nullable: false }),
    __metadata("design:type", String)
], Users.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)("integer", { name: "role", nullable: false }),
    __metadata("design:type", Number)
], Users.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Users.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "boolean", default: true }),
    __metadata("design:type", Boolean)
], Users.prototype, "active", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Displacements_1.Displacements, (displacements) => displacements.user),
    __metadata("design:type", Array)
], Users.prototype, "displacements", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Emissions_1.Emissions, (emissions) => emissions.user),
    __metadata("design:type", Array)
], Users.prototype, "emissions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Engines_1.Engines, (engines) => engines.user),
    __metadata("design:type", Array)
], Users.prototype, "engines", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Exchanges_1.Exchanges, (exchanges) => exchanges.user),
    __metadata("design:type", Array)
], Users.prototype, "exchanges", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Powers_1.Powers, (powers) => powers.user),
    __metadata("design:type", Array)
], Users.prototype, "powers", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Projects_1.Projects, (projects) => projects.user),
    __metadata("design:type", Array)
], Users.prototype, "projects", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.user),
    __metadata("design:type", Array)
], Users.prototype, "requests", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => RequestAreas_1.RequestAreas, (requestAreas) => requestAreas.users),
    (0, typeorm_1.JoinColumn)([{ name: "request_area", referencedColumnName: "id" }]),
    __metadata("design:type", RequestAreas_1.RequestAreas)
], Users.prototype, "requestArea", void 0);
exports.Users = Users = __decorate([
    (0, typeorm_1.Index)("users_email_key", ["email"], { unique: true }),
    (0, typeorm_1.Index)("users_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("users", { schema: "public" })
], Users);
//# sourceMappingURL=Users.js.map