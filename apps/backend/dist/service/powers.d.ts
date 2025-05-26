import { Repository } from 'typeorm';
import { Powers } from '../models/entities/Powers';
import { CreatePowerDto, UpdatePowerDto } from '../dto/power.dto';
export declare class PowersService {
    private readonly powersRepository;
    constructor(powersRepository: Repository<Powers>);
    findAll(): Promise<Powers[]>;
    findById(id: number): Promise<Powers>;
    create(powerDto: CreatePowerDto): Promise<Powers>;
    update(id: number, powerDto: UpdatePowerDto): Promise<Powers>;
    delete(id: number): Promise<void>;
}
