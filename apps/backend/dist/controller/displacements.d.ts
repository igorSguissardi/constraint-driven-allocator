import { DisplacementsService } from '../service/displacements';
import { Displacements } from '../models/entities/Displacements';
import { CreateDisplacementDto, UpdateDisplacementDto } from '../dto/displacement.dto';
export declare class DisplacementsController {
    private readonly displacementsService;
    constructor(displacementsService: DisplacementsService);
    findAll(): Promise<Displacements[]>;
    findById(id: number): Promise<Displacements>;
    create(displacementDto: CreateDisplacementDto, user: any): Promise<Displacements>;
    update(id: number, displacementDto: UpdateDisplacementDto, user: any): Promise<Displacements>;
    delete(id: number): Promise<void>;
}
