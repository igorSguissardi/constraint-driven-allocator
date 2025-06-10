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
exports.TestsCar = void 0;
const typeorm_1 = require("typeorm");
const Cars_1 = require("./Cars");
const Tests_1 = require("./Tests");
const Requests_1 = require("./Requests");
let TestsCar = class TestsCar {
    id;
    car;
    test;
    requests;
};
exports.TestsCar = TestsCar;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "integer", name: "id" }),
    __metadata("design:type", Number)
], TestsCar.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Cars_1.Cars, (cars) => cars.testsCars),
    (0, typeorm_1.JoinColumn)([{ name: "car_id", referencedColumnName: "id" }]),
    __metadata("design:type", Cars_1.Cars)
], TestsCar.prototype, "car", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Tests_1.Tests, (tests) => tests.testsCars),
    (0, typeorm_1.JoinColumn)([{ name: "test_id", referencedColumnName: "id" }]),
    __metadata("design:type", Tests_1.Tests)
], TestsCar.prototype, "test", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Requests_1.Requests, (requests) => requests.car),
    __metadata("design:type", Array)
], TestsCar.prototype, "requests", void 0);
exports.TestsCar = TestsCar = __decorate([
    (0, typeorm_1.Index)("tests_car_pkey", ["id"], { unique: true }),
    (0, typeorm_1.Entity)("tests_car", { schema: "public" })
], TestsCar);
//# sourceMappingURL=TestsCar.js.map