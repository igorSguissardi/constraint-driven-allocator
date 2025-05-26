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
exports.ProjectsExchanges = void 0;
const typeorm_1 = require("typeorm");
const Exchanges_1 = require("./Exchanges");
const Projects_1 = require("./Projects");
let ProjectsExchanges = class ProjectsExchanges {
    id;
    exchange;
    project;
};
exports.ProjectsExchanges = ProjectsExchanges;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], ProjectsExchanges.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Exchanges_1.Exchanges, (exchanges) => exchanges.projectsExchanges),
    (0, typeorm_1.JoinColumn)([{ name: "exchange_id", referencedColumnName: "id" }]),
    __metadata("design:type", Exchanges_1.Exchanges)
], ProjectsExchanges.prototype, "exchange", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Projects_1.Projects, (projects) => projects.projectsExchanges),
    (0, typeorm_1.JoinColumn)([{ name: "project_id", referencedColumnName: "id" }]),
    __metadata("design:type", Projects_1.Projects)
], ProjectsExchanges.prototype, "project", void 0);
exports.ProjectsExchanges = ProjectsExchanges = __decorate([
    (0, typeorm_1.Index)("projects_exchanges_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("projects_exchanges", { schema: "public" })
], ProjectsExchanges);
//# sourceMappingURL=ProjectsExchanges.js.map