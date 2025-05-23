import { Displacements } from "./Displacements";
import { Emissions } from "./Emissions";
import { Engines } from "./Engines";
import { Exchanges } from "./Exchanges";
import { Powers } from "./Powers";
import { Projects } from "./Projects";
import { Tests } from "./Tests";
import { Users } from "./Users";
export declare class Requests {
    id: number;
    workingDays: number | null;
    description: string | null;
    phase: number | null;
    classification: string | null;
    carbody: boolean | null;
    local: string | null;
    destructive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    displacement: Displacements;
    emission: Emissions;
    engine: Engines;
    exchange: Exchanges;
    power: Powers;
    project: Projects;
    test: Tests;
    user: Users;
}
