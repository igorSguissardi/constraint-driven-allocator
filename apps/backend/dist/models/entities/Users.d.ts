import { Displacements } from "./Displacements";
import { Emissions } from "./Emissions";
import { Engines } from "./Engines";
import { Exchanges } from "./Exchanges";
import { Powers } from "./Powers";
import { Projects } from "./Projects";
import { Requests } from "./Requests";
import { RequestAreas } from "./RequestAreas";
export declare class Users {
    id: number;
    name: string;
    email: string;
    password: string;
    role: number;
    createdAt: Date | null;
    active: boolean;
    displacements: Displacements[];
    emissions: Emissions[];
    engines: Engines[];
    exchanges: Exchanges[];
    powers: Powers[];
    projects: Projects[];
    requests: Requests[];
    requestArea: RequestAreas;
}
