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
exports.Tests = void 0;
const typeorm_1 = require("typeorm");
const Requests_1 = require("./Requests");
const TestsCar_1 = require("./TestsCar");
let Tests = class Tests {
    id;
    name;
    status;
    createdAt;
    updatedAt;
    requests;
    testsCars;
};
exports.Tests = Tests;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], Tests.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "name", nullable: true }),
    __metadata("design:type", Object)
], Tests.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("character varying", { name: "status", nullable: true }),
    __metadata("design:type", Object)
], Tests.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "created_at", nullable: true }),
    __metadata("design:type", Object)
], Tests.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)("timestamp without time zone", { name: "updated_at", nullable: true }),
    __metadata("design:type", Object)
], Tests.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.test),
    __metadata("design:type", Array)
], Tests.prototype, "requests", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => TestsCar_1.TestsCar, (testsCar) => testsCar.test),
    __metadata("design:type", Array)
], Tests.prototype, "testsCars", void 0);
exports.Tests = Tests = __decorate([
    (0, typeorm_1.Index)("tests_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("tests", { schema: "public" })
], Tests);
//# sourceMappingURL=Tests.js.map