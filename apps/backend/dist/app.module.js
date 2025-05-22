"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const users_module_1 = require("./modules/users.module");
const auth_module_1 = require("./modules/auth.module");
const Users_1 = require("./models/entities/Users");
const Displacements_1 = require("./models/entities/Displacements");
const Emissions_1 = require("./models/entities/Emissions");
const Engines_1 = require("./models/entities/Engines");
const Exchanges_1 = require("./models/entities/Exchanges");
const Powers_1 = require("./models/entities/Powers");
const Projects_1 = require("./models/entities/Projects");
const Requests_1 = require("./models/entities/Requests");
const RequestAreas_1 = require("./models/entities/RequestAreas");
const Cars_1 = require("./models/entities/Cars");
const Tests_1 = require("./models/entities/Tests");
const TestsCar_1 = require("./models/entities/TestsCar");
const ProjectsDisplacements_1 = require("./models/entities/ProjectsDisplacements");
const ProjectsEmissions_1 = require("./models/entities/ProjectsEmissions");
const ProjectsEngines_1 = require("./models/entities/ProjectsEngines");
const ProjectsExchanges_1 = require("./models/entities/ProjectsExchanges");
const ProjectsPowers_1 = require("./models/entities/ProjectsPowers");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.host,
                port: Number(process.env.port),
                username: process.env.username,
                password: process.env.password,
                database: process.env.database,
                entities: [
                    Users_1.Users,
                    Displacements_1.Displacements,
                    Emissions_1.Emissions,
                    Engines_1.Engines,
                    Exchanges_1.Exchanges,
                    Powers_1.Powers,
                    Projects_1.Projects,
                    Requests_1.Requests,
                    RequestAreas_1.RequestAreas,
                    Cars_1.Cars,
                    Tests_1.Tests,
                    TestsCar_1.TestsCar,
                    ProjectsDisplacements_1.ProjectsDisplacements,
                    ProjectsEmissions_1.ProjectsEmissions,
                    ProjectsEngines_1.ProjectsEngines,
                    ProjectsExchanges_1.ProjectsExchanges,
                    ProjectsPowers_1.ProjectsPowers
                ],
                synchronize: false,
                ssl: {
                    rejectUnauthorized: false,
                },
            }),
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map