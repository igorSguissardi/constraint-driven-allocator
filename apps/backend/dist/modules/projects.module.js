"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const Projects_1 = require("../models/entities/Projects");
const ProjectsEngines_1 = require("../models/entities/ProjectsEngines");
const ProjectsDisplacements_1 = require("../models/entities/ProjectsDisplacements");
const ProjectsPowers_1 = require("../models/entities/ProjectsPowers");
const ProjectsExchanges_1 = require("../models/entities/ProjectsExchanges");
const ProjectsEmissions_1 = require("../models/entities/ProjectsEmissions");
const projects_1 = require("../controller/projects");
const projects_2 = require("../service/projects");
let ProjectsModule = class ProjectsModule {
};
exports.ProjectsModule = ProjectsModule;
exports.ProjectsModule = ProjectsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([
                Projects_1.Projects,
                ProjectsEngines_1.ProjectsEngines,
                ProjectsDisplacements_1.ProjectsDisplacements,
                ProjectsPowers_1.ProjectsPowers,
                ProjectsExchanges_1.ProjectsExchanges,
                ProjectsEmissions_1.ProjectsEmissions
            ])],
        controllers: [projects_1.ProjectsController],
        providers: [projects_2.ProjectsService],
        exports: [projects_2.ProjectsService],
    })
], ProjectsModule);
//# sourceMappingURL=projects.module.js.map