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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Projects_1 = require("../models/entities/Projects");
const ProjectsEngines_1 = require("../models/entities/ProjectsEngines");
const ProjectsDisplacements_1 = require("../models/entities/ProjectsDisplacements");
const ProjectsPowers_1 = require("../models/entities/ProjectsPowers");
const ProjectsExchanges_1 = require("../models/entities/ProjectsExchanges");
const ProjectsEmissions_1 = require("../models/entities/ProjectsEmissions");
let ProjectsService = class ProjectsService {
    projectsRepository;
    projectsEnginesRepository;
    projectsDisplacementsRepository;
    projectsPowersRepository;
    projectsExchangesRepository;
    projectsEmissionsRepository;
    dataSource;
    constructor(projectsRepository, projectsEnginesRepository, projectsDisplacementsRepository, projectsPowersRepository, projectsExchangesRepository, projectsEmissionsRepository, dataSource) {
        this.projectsRepository = projectsRepository;
        this.projectsEnginesRepository = projectsEnginesRepository;
        this.projectsDisplacementsRepository = projectsDisplacementsRepository;
        this.projectsPowersRepository = projectsPowersRepository;
        this.projectsExchangesRepository = projectsExchangesRepository;
        this.projectsEmissionsRepository = projectsEmissionsRepository;
        this.dataSource = dataSource;
    }
    async findAll() {
        return this.projectsRepository.find({
            relations: [
                'user',
                'projectsEngines.engine',
                'projectsDisplacements.displacement',
                'projectsPowers.power',
                'projectsExchanges.exchange',
                'projectsEmissions.emission'
            ]
        });
    }
    async findById(id) {
        const project = await this.projectsRepository.findOne({
            where: { id },
            relations: [
                'user',
                'projectsEngines.engine',
                'projectsDisplacements.displacement',
                'projectsPowers.power',
                'projectsExchanges.exchange',
                'projectsEmissions.emission',
                'cars',
                'requests'
            ]
        });
        if (!project) {
            throw new common_1.NotFoundException(`Projeto com ID ${id} não encontrado`);
        }
        if (project.phasesTime) {
            try {
                project['phasesTimeArray'] = JSON.parse(project.phasesTime);
            }
            catch (e) {
                project['phasesTimeArray'] = [];
            }
        }
        return project;
    }
    async create(projectDto) {
        if (!projectDto.name) {
            throw new common_1.BadRequestException('Nome do projeto é obrigatório');
        }
        if (!projectDto.model) {
            throw new common_1.BadRequestException('Modelo do projeto é obrigatório');
        }
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const project = this.projectsRepository.create({
                name: projectDto.name,
                model: projectDto.model,
                startInvestigationTime: projectDto.startInvestigationTime ? new Date(projectDto.startInvestigationTime) : null,
                endInvestigationTime: projectDto.endInvestigationTime ? new Date(projectDto.endInvestigationTime) : null,
                phasesTime: JSON.stringify(projectDto.phasesTime),
                status: projectDto.status !== undefined ? projectDto.status : true,
                local: projectDto.local,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
            if (projectDto.userId) {
                project.user = { id: projectDto.userId };
            }
            const savedProject = await queryRunner.manager.save(project);
            if (projectDto.engines && projectDto.engines.length > 0) {
                for (const engine of projectDto.engines) {
                    const projectEngine = this.projectsEnginesRepository.create({
                        engine: { id: engine.id },
                        project: savedProject,
                    });
                    await queryRunner.manager.save(projectEngine);
                }
            }
            if (projectDto.displacements && projectDto.displacements.length > 0) {
                for (const displacement of projectDto.displacements) {
                    const projectDisplacement = this.projectsDisplacementsRepository.create({
                        displacement: { id: displacement.id },
                        project: savedProject,
                    });
                    await queryRunner.manager.save(projectDisplacement);
                }
            }
            if (projectDto.powers && projectDto.powers.length > 0) {
                for (const power of projectDto.powers) {
                    const projectPower = this.projectsPowersRepository.create({
                        power: { id: power.id },
                        project: savedProject,
                    });
                    await queryRunner.manager.save(projectPower);
                }
            }
            if (projectDto.exchanges && projectDto.exchanges.length > 0) {
                for (const exchange of projectDto.exchanges) {
                    const projectExchange = this.projectsExchangesRepository.create({
                        exchange: { id: exchange.id },
                        project: savedProject,
                    });
                    await queryRunner.manager.save(projectExchange);
                }
            }
            if (projectDto.emissions && projectDto.emissions.length > 0) {
                for (const emission of projectDto.emissions) {
                    const projectEmission = this.projectsEmissionsRepository.create({
                        emission: { id: emission.id },
                        project: savedProject,
                    });
                    await queryRunner.manager.save(projectEmission);
                }
            }
            await queryRunner.commitTransaction();
            return this.findById(savedProject.id);
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async update(id, projectDto) {
        const project = await this.findById(id);
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            if (projectDto.name !== undefined)
                project.name = projectDto.name;
            if (projectDto.model !== undefined)
                project.model = projectDto.model;
            if (projectDto.startInvestigationTime !== undefined)
                project.startInvestigationTime = new Date(projectDto.startInvestigationTime);
            if (projectDto.endInvestigationTime !== undefined)
                project.endInvestigationTime = new Date(projectDto.endInvestigationTime);
            if (projectDto.phasesTime !== undefined)
                project.phasesTime = JSON.stringify(projectDto.phasesTime);
            if (projectDto.status !== undefined)
                project.status = projectDto.status;
            if (projectDto.local !== undefined)
                project.local = projectDto.local;
            if (projectDto.userId !== undefined)
                project.user = { id: projectDto.userId };
            project.updatedAt = new Date();
            await queryRunner.manager.save(project);
            if (projectDto.engines !== undefined) {
                await queryRunner.manager.delete(ProjectsEngines_1.ProjectsEngines, { project: { id } });
                for (const engine of projectDto.engines) {
                    const projectEngine = this.projectsEnginesRepository.create({
                        engine: { id: engine.id },
                        project: { id },
                    });
                    await queryRunner.manager.save(projectEngine);
                }
            }
            if (projectDto.displacements !== undefined) {
                await queryRunner.manager.delete(ProjectsDisplacements_1.ProjectsDisplacements, { project: { id } });
                for (const displacement of projectDto.displacements) {
                    const projectDisplacement = this.projectsDisplacementsRepository.create({
                        displacement: { id: displacement.id },
                        project: { id },
                    });
                    await queryRunner.manager.save(projectDisplacement);
                }
            }
            if (projectDto.powers !== undefined) {
                await queryRunner.manager.delete(ProjectsPowers_1.ProjectsPowers, { project: { id } });
                for (const power of projectDto.powers) {
                    const projectPower = this.projectsPowersRepository.create({
                        power: { id: power.id },
                        project: { id },
                    });
                    await queryRunner.manager.save(projectPower);
                }
            }
            if (projectDto.exchanges !== undefined) {
                await queryRunner.manager.delete(ProjectsExchanges_1.ProjectsExchanges, { project: { id } });
                for (const exchange of projectDto.exchanges) {
                    const projectExchange = this.projectsExchangesRepository.create({
                        exchange: { id: exchange.id },
                        project: { id },
                    });
                    await queryRunner.manager.save(projectExchange);
                }
            }
            if (projectDto.emissions !== undefined) {
                await queryRunner.manager.delete(ProjectsEmissions_1.ProjectsEmissions, { project: { id } });
                for (const emission of projectDto.emissions) {
                    const projectEmission = this.projectsEmissionsRepository.create({
                        emission: { id: emission.id },
                        project: { id },
                    });
                    await queryRunner.manager.save(projectEmission);
                }
            }
            await queryRunner.commitTransaction();
            return this.findById(id);
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async delete(id) {
        const project = await this.findById(id);
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            await queryRunner.manager.delete(ProjectsEngines_1.ProjectsEngines, { project: { id } });
            await queryRunner.manager.delete(ProjectsDisplacements_1.ProjectsDisplacements, { project: { id } });
            await queryRunner.manager.delete(ProjectsPowers_1.ProjectsPowers, { project: { id } });
            await queryRunner.manager.delete(ProjectsExchanges_1.ProjectsExchanges, { project: { id } });
            await queryRunner.manager.delete(ProjectsEmissions_1.ProjectsEmissions, { project: { id } });
            await queryRunner.manager.remove(project);
            await queryRunner.commitTransaction();
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async getProjectConstraints(id) {
        const project = await this.findById(id);
        const constraints = {
            engines: [],
            displacements: [],
            powers: [],
            exchanges: [],
            emissions: []
        };
        if (project.projectsEngines && project.projectsEngines.length > 0) {
            constraints.engines = project.projectsEngines.map(pe => ({
                id: pe.engine.id,
                name: pe.engine.name,
                status: pe.engine.status
            }));
        }
        if (project.projectsDisplacements && project.projectsDisplacements.length > 0) {
            constraints.displacements = project.projectsDisplacements.map(pd => ({
                id: pd.displacement.id,
                name: pd.displacement.name,
                status: pd.displacement.status
            }));
        }
        if (project.projectsPowers && project.projectsPowers.length > 0) {
            constraints.powers = project.projectsPowers.map(pp => ({
                id: pp.power.id,
                name: pp.power.name,
                status: pp.power.status
            }));
        }
        if (project.projectsExchanges && project.projectsExchanges.length > 0) {
            constraints.exchanges = project.projectsExchanges.map(pe => ({
                id: pe.exchange.id,
                name: pe.exchange.name,
                status: pe.exchange.status
            }));
        }
        if (project.projectsEmissions && project.projectsEmissions.length > 0) {
            constraints.emissions = project.projectsEmissions.map(pe => ({
                id: pe.emission.id,
                name: pe.emission.name,
                status: pe.emission.status
            }));
        }
        return constraints;
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Projects_1.Projects)),
    __param(1, (0, typeorm_1.InjectRepository)(ProjectsEngines_1.ProjectsEngines)),
    __param(2, (0, typeorm_1.InjectRepository)(ProjectsDisplacements_1.ProjectsDisplacements)),
    __param(3, (0, typeorm_1.InjectRepository)(ProjectsPowers_1.ProjectsPowers)),
    __param(4, (0, typeorm_1.InjectRepository)(ProjectsExchanges_1.ProjectsExchanges)),
    __param(5, (0, typeorm_1.InjectRepository)(ProjectsEmissions_1.ProjectsEmissions)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], ProjectsService);
//# sourceMappingURL=projects.js.map