"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const jwt_1 = require("@nestjs/jwt");
const common_1 = require("@nestjs/common");
const auth_1 = require("../controller/auth");
const auth_service_1 = require("../service/auth.service");
const users_1 = require("../service/users");
const typeorm_1 = require("@nestjs/typeorm");
const Users_1 = require("../models/entities/Users");
const RequestAreas_1 = require("../models/entities/RequestAreas");
const protected_1 = require("../controller/protected");
const jwt_auth_guard_1 = require("./jwt-auth.guard");
const auth_service_2 = require("./auth.service");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            jwt_1.JwtModule.register({
                secret: 'SUA_CHAVE_SECRETA_AQUI',
                signOptions: { expiresIn: '1d' },
            }),
            typeorm_1.TypeOrmModule.forFeature([Users_1.Users, RequestAreas_1.RequestAreas]),
        ],
        controllers: [auth_1.AuthController, protected_1.ProtectedController],
        providers: [auth_service_1.AuthService, users_1.UsersService, jwt_auth_guard_1.JwtAuthGuard, auth_service_2.JwtStrategy],
        exports: [auth_service_1.AuthService],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map