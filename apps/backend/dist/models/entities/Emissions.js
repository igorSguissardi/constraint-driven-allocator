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
exports.Emissions = void 0;
const typeorm_1 = require("typeorm");
const Cars_1 = require("./Cars");
const Users_1 = require("./Users");
const ProjectsEmissions_1 = require("./ProjectsEmissions");
const Requests_1 = require("./Requests");
let Emissions = class Emissions {
    id;
    name;
    status;
    createdAt;
    updatedAt;
    cars;
    user;
    projectsEmissions;
    requests;
};
exports.Emissions = Emissions;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Emissions.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "name", nullable: true }),
    __metadata("design:type", Object)
], Emissions.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "status", nullable: true }),
    __metadata("design:type", Object)
], Emissions.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Emissions.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "updated_at", nullable: true }),
    __metadata("design:type", Object)
], Emissions.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Cars_1.Cars, (cars) => cars.emission),
    __metadata("design:type", Array)
], Emissions.prototype, "cars", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Users_1.Users, (users) => users.emissions),
    (0, typeorm_1.JoinColumn)([{ name: "user_id", referencedColumnName: "id" }]),
    __metadata("design:type", Users_1.Users)
], Emissions.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsEmissions_1.ProjectsEmissions, (projectsEmissions) => projectsEmissions.emission),
    __metadata("design:type", Array)
], Emissions.prototype, "projectsEmissions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.emission),
    __metadata("design:type", Array)
], Emissions.prototype, "requests", void 0);
exports.Emissions = Emissions = __decorate([
    (0, typeorm_1.Index)("emissions_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("emissions", { schema: "public" })
], Emissions);
//# sourceMappingURL=Emissions.js.map