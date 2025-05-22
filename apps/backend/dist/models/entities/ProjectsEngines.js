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
exports.ProjectsEngines = void 0;
const typeorm_1 = require("typeorm");
const Engines_1 = require("./Engines");
const Projects_1 = require("./Projects");
let ProjectsEngines = class ProjectsEngines {
    id;
    engine;
    project;
};
exports.ProjectsEngines = ProjectsEngines;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], ProjectsEngines.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Engines_1.Engines, (engines) => engines.projectsEngines),
    (0, typeorm_1.JoinColumn)([{ name: "engine_id", referencedColumnName: "id" }]),
    __metadata("design:type", Engines_1.Engines)
], ProjectsEngines.prototype, "engine", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Projects_1.Projects, (projects) => projects.projectsEngines),
    (0, typeorm_1.JoinColumn)([{ name: "project_id", referencedColumnName: "id" }]),
    __metadata("design:type", Projects_1.Projects)
], ProjectsEngines.prototype, "project", void 0);
exports.ProjectsEngines = ProjectsEngines = __decorate([
    (0, typeorm_1.Index)("projects_engines_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("projects_engines", { schema: "public" })
], ProjectsEngines);
//# sourceMappingURL=ProjectsEngines.js.map