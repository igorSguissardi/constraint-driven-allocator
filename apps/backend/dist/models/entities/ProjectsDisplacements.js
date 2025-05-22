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
exports.ProjectsDisplacements = void 0;
const typeorm_1 = require("typeorm");
const Displacements_1 = require("./Displacements");
const Projects_1 = require("./Projects");
let ProjectsDisplacements = class ProjectsDisplacements {
    id;
    displacement;
    project;
};
exports.ProjectsDisplacements = ProjectsDisplacements;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], ProjectsDisplacements.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Displacements_1.Displacements, (displacements) => displacements.projectsDisplacements),
    (0, typeorm_1.JoinColumn)([{ name: "displacement_id", referencedColumnName: "id" }]),
    __metadata("design:type", Displacements_1.Displacements)
], ProjectsDisplacements.prototype, "displacement", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Projects_1.Projects, (projects) => projects.projectsDisplacements),
    (0, typeorm_1.JoinColumn)([{ name: "project_id", referencedColumnName: "id" }]),
    __metadata("design:type", Projects_1.Projects)
], ProjectsDisplacements.prototype, "project", void 0);
exports.ProjectsDisplacements = ProjectsDisplacements = __decorate([
    (0, typeorm_1.Index)("projects_displacements_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("projects_displacements", { schema: "public" })
], ProjectsDisplacements);
//# sourceMappingURL=ProjectsDisplacements.js.map