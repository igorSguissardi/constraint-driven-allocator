import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsEngines } from "./ProjectsEngines";
import { Requests } from "./Requests";
export declare class Engines {
    id: number;
    name: string | null;
    status: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    cars: Cars[];
    user: Users;
    projectsEngines: ProjectsEngines[];
    requests: Requests[];
}
