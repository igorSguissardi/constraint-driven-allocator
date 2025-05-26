import { EnginesService } from '../service/engines';
import { Engines } from '../models/entities/Engines';
import { CreateEngineDto, UpdateEngineDto } from '../dto/engine.dto';
export declare class EnginesController {
    private readonly enginesService;
    constructor(enginesService: EnginesService);
    findAll(): Promise<Engines[]>;
    findById(id: number): Promise<Engines>;
    create(engineDto: CreateEngineDto, user: any): Promise<Engines>;
    update(id: number, engineDto: UpdateEngineDto, user: any): Promise<Engines>;
    delete(id: number): Promise<void>;
}
