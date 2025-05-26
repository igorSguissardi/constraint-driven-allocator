import { PowersService } from '../service/powers';
import { Powers } from '../models/entities/Powers';
import { CreatePowerDto, UpdatePowerDto } from '../dto/power.dto';
export declare class PowersController {
    private readonly powersService;
    constructor(powersService: PowersService);
    findAll(): Promise<Powers[]>;
    findById(id: number): Promise<Powers>;
    create(powerDto: CreatePowerDto, user: any): Promise<Powers>;
    update(id: number, powerDto: UpdatePowerDto, user: any): Promise<Powers>;
    delete(id: number): Promise<void>;
}
