import { Repository } from 'typeorm';
import { Engines } from '../models/entities/Engines';
import { CreateEngineDto, UpdateEngineDto } from '../dto/engine.dto';
export declare class EnginesService {
    private readonly enginesRepository;
    constructor(enginesRepository: Repository<Engines>);
    findAll(): Promise<Engines[]>;
    findById(id: number): Promise<Engines>;
    create(engineDto: CreateEngineDto): Promise<Engines>;
    update(id: number, engineDto: UpdateEngineDto): Promise<Engines>;
    delete(id: number): Promise<void>;
}
