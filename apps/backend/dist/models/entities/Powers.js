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
exports.Powers = void 0;
const typeorm_1 = require("typeorm");
const Cars_1 = require("./Cars");
const Users_1 = require("./Users");
const ProjectsPowers_1 = require("./ProjectsPowers");
const Requests_1 = require("./Requests");
let Powers = class Powers {
    id;
    name;
    status;
    createdAt;
    updatedAt;
    cars;
    user;
    projectsPowers;
    requests;
};
exports.Powers = Powers;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Powers.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "name", nullable: true }),
    __metadata("design:type", Object)
], Powers.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("boolean", { name: "status", nullable: true }),
    __metadata("design:type", Object)
], Powers.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Powers.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "updated_at", nullable: true }),
    __metadata("design:type", Object)
], Powers.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Cars_1.Cars, (cars) => cars.power),
    __metadata("design:type", Array)
], Powers.prototype, "cars", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Users_1.Users, (users) => users.powers),
    (0, typeorm_1.JoinColumn)([{ name: "user_id", referencedColumnName: "id" }]),
    __metadata("design:type", Users_1.Users)
], Powers.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectsPowers_1.ProjectsPowers, (projectsPowers) => projectsPowers.power),
    __metadata("design:type", Array)
], Powers.prototype, "projectsPowers", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.power),
    __metadata("design:type", Array)
], Powers.prototype, "requests", void 0);
exports.Powers = Powers = __decorate([
    (0, typeorm_1.Index)("powers_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("powers", { schema: "public" })
], Powers);
//# sourceMappingURL=Powers.js.map