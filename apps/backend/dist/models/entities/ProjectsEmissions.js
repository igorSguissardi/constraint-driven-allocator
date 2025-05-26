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
exports.ProjectsEmissions = void 0;
const typeorm_1 = require("typeorm");
const Emissions_1 = require("./Emissions");
const Projects_1 = require("./Projects");
let ProjectsEmissions = class ProjectsEmissions {
    id;
    emission;
    project;
};
exports.ProjectsEmissions = ProjectsEmissions;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], ProjectsEmissions.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Emissions_1.Emissions, (emissions) => emissions.projectsEmissions),
    (0, typeorm_1.JoinColumn)([{ name: "emission_id", referencedColumnName: "id" }]),
    __metadata("design:type", Emissions_1.Emissions)
], ProjectsEmissions.prototype, "emission", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Projects_1.Projects, (projects) => projects.projectsEmissions),
    (0, typeorm_1.JoinColumn)([{ name: "project_id", referencedColumnName: "id" }]),
    __metadata("design:type", Projects_1.Projects)
], ProjectsEmissions.prototype, "project", void 0);
exports.ProjectsEmissions = ProjectsEmissions = __decorate([
    (0, typeorm_1.Index)("projects_emissions_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("projects_emissions", { schema: "public" })
], ProjectsEmissions);
//# sourceMappingURL=ProjectsEmissions.js.map