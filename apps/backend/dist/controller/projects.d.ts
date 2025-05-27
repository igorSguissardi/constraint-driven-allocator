import { ProjectsService, ProjectConstraints } from '../service/projects';
import { Projects } from '../models/entities/Projects';
import { CreateProjectDto, UpdateProjectDto } from '../dto/project.dto';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    findAll(): Promise<Projects[]>;
    findById(id: number): Promise<Projects>;
    create(projectDto: CreateProjectDto, user: any): Promise<Projects>;
    update(id: number, projectDto: UpdateProjectDto, user: any): Promise<Projects>;
    delete(id: number): Promise<{
        message: string;
    }>;
    getProjectConstraints(id: number): Promise<ProjectConstraints>;
}
