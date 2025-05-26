export declare class ProjectRelationshipDto {
    id: number;
}
export declare class CreateProjectDto {
    name: string;
    model: string;
    startInvestigationTime?: string;
    endInvestigationTime?: string;
    phasesTime: number[];
    status?: boolean;
    local?: string;
    userId?: number;
    engines?: ProjectRelationshipDto[];
    displacements?: ProjectRelationshipDto[];
    powers?: ProjectRelationshipDto[];
    exchanges?: ProjectRelationshipDto[];
    emissions?: ProjectRelationshipDto[];
}
export declare class UpdateProjectDto {
    name?: string;
    model?: string;
    startInvestigationTime?: string;
    endInvestigationTime?: string;
    phasesTime?: number[];
    status?: boolean;
    local?: string;
    userId?: number;
    engines?: ProjectRelationshipDto[];
    displacements?: ProjectRelationshipDto[];
    powers?: ProjectRelationshipDto[];
    exchanges?: ProjectRelationshipDto[];
    emissions?: ProjectRelationshipDto[];
}
