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
exports.Projects = void 0;
const typeorm_1 = require("typeorm");
const Cars_1 = require("./Cars");
const Users_1 = require("./Users");
const ProjectsDisplacements_1 = require("./ProjectsDisplacements");
const ProjectsEmissions_1 = require("./ProjectsEmissions");
const ProjectsEngines_1 = require("./ProjectsEngines");
const ProjectsExchanges_1 = require("./ProjectsExchanges");
const ProjectsPowers_1 = require("./ProjectsPowers");
const Requests_1 = require("./Requests");
let Projects = class Projects {
    id;
    name;
    model;
    startInvestigationTime;
    endInvestigationTime;
    phasesTime;
    status;
    local;
    createdAt;
    updatedAt;
    cars;
    user;
    projectsDisplacements;
    projectsEmissions;
    projectsEngines;
    projectsExchanges;
    projectsPowers;
    requests;
};
exports.Projects = Projects;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Projects.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "name", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "model", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "model", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "start_investigation_time", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "startInvestigationTime", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "end_investigation_time", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "endInvestigationTime", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "phases_time", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "phasesTime", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "status", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "local", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "local", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "updated_at", nullable: true }),
    __metadata("design:type", Object)
], Projects.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Cars_1.Cars, (cars) => cars.project),
    __metadata("design:type", Array)
], Projects.prototype, "cars", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Users_1.Users, (users) => users.projects),
    (0, typeorm_1.JoinColumn)([{ name: "user_id", referencedColumnName: "id" }]),
    __metadata("design:type", Users_1.Users)
], Projects.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsDisplacements_1.ProjectsDisplacements, (projectsDisplacements) => projectsDisplacements.project),
    __metadata("design:type", Array)
], Projects.prototype, "projectsDisplacements", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsEmissions_1.ProjectsEmissions, (projectsEmissions) => projectsEmissions.project),
    __metadata("design:type", Array)
], Projects.prototype, "projectsEmissions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsEngines_1.ProjectsEngines, (projectsEngines) => projectsEngines.project),
    __metadata("design:type", Array)
], Projects.prototype, "projectsEngines", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsExchanges_1.ProjectsExchanges, (projectsExchanges) => projectsExchanges.project),
    __metadata("design:type", Array)
], Projects.prototype, "projectsExchanges", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsPowers_1.ProjectsPowers, (projectsPowers) => projectsPowers.project),
    __metadata("design:type", Array)
], Projects.prototype, "projectsPowers", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.project),
    __metadata("design:type", Array)
], Projects.prototype, "requests", void 0);
exports.Projects = Projects = __decorate([
    (0, typeorm_1.Index)("projects_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("projects", { schema: "public" })
], Projects);
//# sourceMappingURL=Projects.js.map