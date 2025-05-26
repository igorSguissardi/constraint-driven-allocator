import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsEmissions } from "./ProjectsEmissions";
import { Requests } from "./Requests";
export declare class Emissions {
    id: number;
    name: string | null;
    status: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    cars: Cars[];
    user: Users;
    projectsEmissions: ProjectsEmissions[];
    requests: Requests[];
}
