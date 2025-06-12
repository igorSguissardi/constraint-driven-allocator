import { CarsService } from '../service/cars';
import { CreateCarDto, UpdateCarDto } from '../dto/car.dto';
import { CreateMultipleCarsDto } from '../dto/multiple-cars.dto';
export declare class CarsController {
    private readonly carsService;
    constructor(carsService: CarsService);
    findAll(): Promise<import("../models/entities/Cars").Cars[]>;
    findByProjectId(projectId: number): Promise<import("../models/entities/Cars").Cars[]>;
    findById(id: number): Promise<import("../models/entities/Cars").Cars | null>;
    create(dto: CreateCarDto): Promise<import("../models/entities/Cars").Cars | null>;
    createMultiple(dto: CreateMultipleCarsDto): Promise<import("../models/entities/Cars").Cars[]>;
    update(id: number, dto: UpdateCarDto): Promise<import("../models/entities/Cars").Cars | null>;
    remove(id: number): Promise<{
        message: string;
    } | null>;
    findTestsByCarId(id: number): Promise<never[]>;
    findRequestsByCarId(id: number): Promise<import("../models/entities/Requests").Requests[]>;
    uncoupleRequestFromCar(carId: number, requestId: number): Promise<{
        message: string;
    }>;
    coupleRequestFromCar(carId: number, requestId: number): Promise<{
        message: string;
    }>;
}
