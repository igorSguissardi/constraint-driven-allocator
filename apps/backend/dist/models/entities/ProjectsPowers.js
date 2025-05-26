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
exports.ProjectsPowers = void 0;
const typeorm_1 = require("typeorm");
const Powers_1 = require("./Powers");
const Projects_1 = require("./Projects");
let ProjectsPowers = class ProjectsPowers {
    id;
    power;
    project;
};
exports.ProjectsPowers = ProjectsPowers;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], ProjectsPowers.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Powers_1.Powers, (powers) => powers.projectsPowers),
    (0, typeorm_1.JoinColumn)([{ name: "power_id", referencedColumnName: "id" }]),
    __metadata("design:type", Powers_1.Powers)
], ProjectsPowers.prototype, "power", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Projects_1.Projects, (projects) => projects.projectsPowers),
    (0, typeorm_1.JoinColumn)([{ name: "project_id", referencedColumnName: "id" }]),
    __metadata("design:type", Projects_1.Projects)
], ProjectsPowers.prototype, "project", void 0);
exports.ProjectsPowers = ProjectsPowers = __decorate([
    (0, typeorm_1.Index)("projects_powers_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("projects_powers", { schema: "public" })
], ProjectsPowers);
//# sourceMappingURL=ProjectsPowers.js.map