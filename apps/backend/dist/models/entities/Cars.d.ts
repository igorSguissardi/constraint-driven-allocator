import { Displacements } from "./Displacements";
import { Emissions } from "./Emissions";
import { Engines } from "./Engines";
import { Exchanges } from "./Exchanges";
import { Powers } from "./Powers";
import { Projects } from "./Projects";
import { Requests } from "./Requests";
import { TestsCar } from "./TestsCar";
export declare class Cars {
    id: number;
    phase: number | null;
    classification: string | null;
    qtd: number | null;
    createdAt: Date | null;
    displacement: Displacements;
    emission: Emissions;
    engine: Engines;
    exchange: Exchanges;
    power: Powers;
    project: Projects;
    requests: Requests[];
    testsCars: TestsCar[];
}
