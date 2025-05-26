import { Requests } from "./Requests";
import { TestsCar } from "./TestsCar";
export declare class Tests {
    id: number;
    name: string | null;
    status: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    requests: Requests[];
    testsCars: TestsCar[];
}
