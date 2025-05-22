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
    name: string | null;
    email: string | null;
    password: string | null;
    role: number | null;
    createdAt: Date | null;
    displacements: Displacements[];
    emissions: Emissions[];
    engines: Engines[];
    exchanges: Exchanges[];
    powers: Powers[];
    projects: Projects[];
    requests: Requests[];
    requestArea: RequestAreas;
}
