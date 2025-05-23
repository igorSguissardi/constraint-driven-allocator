import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsDisplacements } from "./ProjectsDisplacements";
import { ProjectsEmissions } from "./ProjectsEmissions";
import { ProjectsEngines } from "./ProjectsEngines";
import { ProjectsExchanges } from "./ProjectsExchanges";
import { ProjectsPowers } from "./ProjectsPowers";
import { Requests } from "./Requests";
export declare class Projects {
    id: number;
    name: string | null;
    model: string | null;
    startInvestigationTime: Date | null;
    endInvestigationTime: Date | null;
    phasesTime: string | null;
    status: boolean | null;
    local: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    cars: Cars[];
    user: Users;
    projectsDisplacements: ProjectsDisplacements[];
    projectsEmissions: ProjectsEmissions[];
    projectsEngines: ProjectsEngines[];
    projectsExchanges: ProjectsExchanges[];
    projectsPowers: ProjectsPowers[];
    requests: Requests[];
}
