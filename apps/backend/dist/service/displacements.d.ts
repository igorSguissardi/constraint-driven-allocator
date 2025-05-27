import { Repository } from 'typeorm';
import { Displacements } from '../models/entities/Displacements';
import { CreateDisplacementDto, UpdateDisplacementDto } from '../dto/displacement.dto';
export declare class DisplacementsService {
    private readonly displacementsRepository;
    constructor(displacementsRepository: Repository<Displacements>);
    findAll(): Promise<Displacements[]>;
    findById(id: number): Promise<Displacements>;
    create(displacementDto: CreateDisplacementDto, userId: number): Promise<Displacements>;
    update(id: number, displacementDto: UpdateDisplacementDto, userId: number): Promise<Displacements>;
    delete(id: number): Promise<void>;
}
