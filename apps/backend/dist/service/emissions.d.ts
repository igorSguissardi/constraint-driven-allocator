import { Repository } from 'typeorm';
import { Emissions } from '../models/entities/Emissions';
import { CreateEmissionDto, UpdateEmissionDto } from '../dto/emission.dto';
export declare class EmissionsService {
    private readonly emissionsRepository;
    constructor(emissionsRepository: Repository<Emissions>);
    findAll(): Promise<Emissions[]>;
    findById(id: number): Promise<Emissions>;
    create(emissionDto: CreateEmissionDto, userId: number): Promise<Emissions>;
    update(id: number, emissionDto: UpdateEmissionDto, userId: number): Promise<Emissions>;
    delete(id: number): Promise<void>;
}
