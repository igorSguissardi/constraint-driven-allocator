import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsExchanges } from "./ProjectsExchanges";
import { Requests } from "./Requests";
export declare class Exchanges {
    id: number;
    name: string | null;
    status: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    cars: Cars[];
    user: Users;
    projectsExchanges: ProjectsExchanges[];
    requests: Requests[];
}
