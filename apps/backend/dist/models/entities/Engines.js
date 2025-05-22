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
exports.Engines = void 0;
const typeorm_1 = require("typeorm");
const Cars_1 = require("./Cars");
const Users_1 = require("./Users");
const ProjectsEngines_1 = require("./ProjectsEngines");
const Requests_1 = require("./Requests");
let Engines = class Engines {
    id;
    name;
    status;
    createdAt;
    updatedAt;
    cars;
    user;
    projectsEngines;
    requests;
};
exports.Engines = Engines;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Engines.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "name", nullable: true }),
    __metadata("design:type", Object)
], Engines.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "status", nullable: true }),
    __metadata("design:type", Object)
], Engines.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Engines.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "updated_at", nullable: true }),
    __metadata("design:type", Object)
], Engines.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Cars_1.Cars, (cars) => cars.engine),
    __metadata("design:type", Array)
], Engines.prototype, "cars", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Users_1.Users, (users) => users.engines),
    (0, typeorm_1.JoinColumn)([{ name: "user_id", referencedColumnName: "id" }]),
    __metadata("design:type", Users_1.Users)
], Engines.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsEngines_1.ProjectsEngines, (projectsEngines) => projectsEngines.engine),
    __metadata("design:type", Array)
], Engines.prototype, "projectsEngines", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.engine),
    __metadata("design:type", Array)
], Engines.prototype, "requests", void 0);
exports.Engines = Engines = __decorate([
    (0, typeorm_1.Index)("engines_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("engines", { schema: "public" })
], Engines);
//# sourceMappingURL=Engines.js.map