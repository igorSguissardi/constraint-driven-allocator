import { EmissionsService } from '../service/emissions';
import { Emissions } from '../models/entities/Emissions';
import { CreateEmissionDto, UpdateEmissionDto } from '../dto/emission.dto';
export declare class EmissionsController {
    private readonly emissionsService;
    constructor(emissionsService: EmissionsService);
    findAll(): Promise<Emissions[]>;
    findById(id: number): Promise<Emissions>;
    create(emissionDto: CreateEmissionDto): Promise<Emissions>;
    update(id: number, emissionDto: UpdateEmissionDto): Promise<Emissions>;
    delete(id: number): Promise<void>;
}
