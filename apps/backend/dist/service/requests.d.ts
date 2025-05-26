import { Repository } from 'typeorm';
import { Requests } from '../models/entities/Requests';
import { Tests } from '../models/entities/Tests';
import { Projects } from '../models/entities/Projects';
import { Engines } from '../models/entities/Engines';
import { Displacements } from '../models/entities/Displacements';
import { Powers } from '../models/entities/Powers';
import { Exchanges } from '../models/entities/Exchanges';
import { Emissions } from '../models/entities/Emissions';
import { Users } from '../models/entities/Users';
import { CreateRequestDto, UpdateRequestDto } from '../dto/request.dto';
export declare class RequestsService {
    private requestsRepository;
    private testsRepository;
    private projectsRepository;
    private enginesRepository;
    private displacementsRepository;
    private powersRepository;
    private exchangesRepository;
    private emissionsRepository;
    private usersRepository;
    constructor(requestsRepository: Repository<Requests>, testsRepository: Repository<Tests>, projectsRepository: Repository<Projects>, enginesRepository: Repository<Engines>, displacementsRepository: Repository<Displacements>, powersRepository: Repository<Powers>, exchangesRepository: Repository<Exchanges>, emissionsRepository: Repository<Emissions>, usersRepository: Repository<Users>);
    findAll(): Promise<Requests[]>;
    findById(id: number): Promise<Requests>;
    create(dto: CreateRequestDto): Promise<Requests>;
    update(id: number, dto: UpdateRequestDto): Promise<Requests>;
    delete(id: number): Promise<void>;
    findByUserId(userId: number): Promise<Requests[]>;
}
