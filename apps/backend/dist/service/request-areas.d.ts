import { Repository } from 'typeorm';
import { RequestAreas } from '../models/entities/RequestAreas';
import { CreateRequestAreaDto, UpdateRequestAreaDto } from '../dto/request-area.dto';
export declare class RequestAreasService {
    private requestAreasRepository;
    constructor(requestAreasRepository: Repository<RequestAreas>);
    findAll(): Promise<RequestAreas[]>;
    findById(id: number): Promise<RequestAreas>;
    create(requestAreaDto: CreateRequestAreaDto): Promise<RequestAreas>;
    update(id: number, requestAreaDto: UpdateRequestAreaDto): Promise<RequestAreas>;
    delete(id: number): Promise<void>;
}
