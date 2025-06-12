import { Repository, DataSource } from 'typeorm';
import { Cars } from '../models/entities/Cars';
import { Displacements } from '../models/entities/Displacements';
import { Emissions } from '../models/entities/Emissions';
import { Engines } from '../models/entities/Engines';
import { Exchanges } from '../models/entities/Exchanges';
import { Powers } from '../models/entities/Powers';
import { Projects } from '../models/entities/Projects';
import { Tests } from '../models/entities/Tests';
import { TestsCar } from '../models/entities/TestsCar';
import { Requests } from '../models/entities/Requests';
import { CreateCarDto, UpdateCarDto } from '../dto/car.dto';
import { CreateMultipleCarsDto } from '../dto/multiple-cars.dto';
export declare class CarsService {
    private readonly carsRepository;
    private readonly testsCarRepository;
    private readonly testsRepository;
    private readonly displacementsRepository;
    private readonly emissionsRepository;
    private readonly enginesRepository;
    private readonly exchangesRepository;
    private readonly powersRepository;
    private readonly projectsRepository;
    private readonly requestsRepository;
    private dataSource;
    constructor(carsRepository: Repository<Cars>, testsCarRepository: Repository<TestsCar>, testsRepository: Repository<Tests>, displacementsRepository: Repository<Displacements>, emissionsRepository: Repository<Emissions>, enginesRepository: Repository<Engines>, exchangesRepository: Repository<Exchanges>, powersRepository: Repository<Powers>, projectsRepository: Repository<Projects>, requestsRepository: Repository<Requests>, dataSource: DataSource);
    findAll(): Promise<Cars[]>;
    findById(id: number): Promise<Cars | null>;
    findByProjectId(projectId: number): Promise<Cars[]>;
    create(dto: CreateCarDto): Promise<Cars | null>;
    update(id: number, dto: UpdateCarDto): Promise<Cars | null>;
    remove(id: number): Promise<{
        message: string;
    } | null>;
    findTestsByCarId(carId: number): Promise<never[]>;
    findRequestsByCarId(carId: number): Promise<Requests[]>;
    uncoupleRequestFromCar(carId: number, requestId: number): Promise<{
        message: string;
    }>;
    coupleRequestFromCar(carId: number, requestId: number): Promise<{
        message: string;
    }>;
    createMultiple(dto: CreateMultipleCarsDto): Promise<Cars[]>;
}
