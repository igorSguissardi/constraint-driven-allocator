import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsDisplacements } from "./ProjectsDisplacements";
import { Requests } from "./Requests";
export declare class Displacements {
    id: number;
    name: string | null;
    status: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    cars: Cars[];
    user: Users;
    projectsDisplacements: ProjectsDisplacements[];
    requests: Requests[];
}
