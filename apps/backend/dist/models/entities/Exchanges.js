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
exports.Exchanges = void 0;
const typeorm_1 = require("typeorm");
const Cars_1 = require("./Cars");
const Users_1 = require("./Users");
const ProjectsExchanges_1 = require("./ProjectsExchanges");
const Requests_1 = require("./Requests");
let Exchanges = class Exchanges {
    id;
    name;
    status;
    createdAt;
    updatedAt;
    cars;
    user;
    projectsExchanges;
    requests;
};
exports.Exchanges = Exchanges;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Exchanges.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "name", nullable: true }),
    __metadata("design:type", Object)
], Exchanges.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "status", nullable: true }),
    __metadata("design:type", Object)
], Exchanges.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Exchanges.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "updated_at", nullable: true }),
    __metadata("design:type", Object)
], Exchanges.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Cars_1.Cars, (cars) => cars.exchange),
    __metadata("design:type", Array)
], Exchanges.prototype, "cars", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Users_1.Users, (users) => users.exchanges),
    (0, typeorm_1.JoinColumn)([{ name: "user_id", referencedColumnName: "id" }]),
    __metadata("design:type", Users_1.Users)
], Exchanges.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsExchanges_1.ProjectsExchanges, (projectsExchanges) => projectsExchanges.exchange),
    __metadata("design:type", Array)
], Exchanges.prototype, "projectsExchanges", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.exchange),
    __metadata("design:type", Array)
], Exchanges.prototype, "requests", void 0);
exports.Exchanges = Exchanges = __decorate([
    (0, typeorm_1.Index)("exchanges_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("exchanges", { schema: "public" })
], Exchanges);
//# sourceMappingURL=Exchanges.js.map