import { Repository, DataSource } from 'typeorm';
import { Projects } from '../models/entities/Projects';
import { ProjectsEngines } from '../models/entities/ProjectsEngines';
import { ProjectsDisplacements } from '../models/entities/ProjectsDisplacements';
import { ProjectsPowers } from '../models/entities/ProjectsPowers';
import { ProjectsExchanges } from '../models/entities/ProjectsExchanges';
import { ProjectsEmissions } from '../models/entities/ProjectsEmissions';
import { CreateProjectDto, UpdateProjectDto } from '../dto/project.dto';
export interface ProjectConstraintItem {
    id: number;
    name: string | null;
    status: boolean | null;
}
export interface ProjectConstraints {
    engines: ProjectConstraintItem[];
    displacements: ProjectConstraintItem[];
    powers: ProjectConstraintItem[];
    exchanges: ProjectConstraintItem[];
    emissions: ProjectConstraintItem[];
}
export declare class ProjectsService {
    private projectsRepository;
    private projectsEnginesRepository;
    private projectsDisplacementsRepository;
    private projectsPowersRepository;
    private projectsExchangesRepository;
    private projectsEmissionsRepository;
    private dataSource;
    constructor(projectsRepository: Repository<Projects>, projectsEnginesRepository: Repository<ProjectsEngines>, projectsDisplacementsRepository: Repository<ProjectsDisplacements>, projectsPowersRepository: Repository<ProjectsPowers>, projectsExchangesRepository: Repository<ProjectsExchanges>, projectsEmissionsRepository: Repository<ProjectsEmissions>, dataSource: DataSource);
    findAll(): Promise<Projects[]>;
    findById(id: number): Promise<Projects>;
    create(projectDto: CreateProjectDto, userId: number): Promise<Projects>;
    update(id: number, projectDto: UpdateProjectDto, userId?: number): Promise<Projects>;
    delete(id: number): Promise<void>;
    getProjectConstraints(id: number): Promise<ProjectConstraints>;
}
