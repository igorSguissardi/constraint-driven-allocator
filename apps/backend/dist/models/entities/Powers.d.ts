import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsPowers } from "./ProjectsPowers";
import { Requests } from "./Requests";
export declare class Powers {
    id: number;
    name: string | null;
    status: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    cars: Cars[];
    user: Users;
    projectsPowers: ProjectsPowers[];
    requests: Requests[];
}
