import { RequestAreasService } from '../service/request-areas';
import { RequestAreas } from '../models/entities/RequestAreas';
import { CreateRequestAreaDto, UpdateRequestAreaDto } from '../dto/request-area.dto';
export declare class RequestAreasController {
    private readonly requestAreasService;
    constructor(requestAreasService: RequestAreasService);
    findAll(): Promise<RequestAreas[]>;
    findById(id: number): Promise<RequestAreas>;
    create(requestAreaDto: CreateRequestAreaDto): Promise<RequestAreas>;
    update(id: number, requestAreaDto: UpdateRequestAreaDto): Promise<RequestAreas>;
    delete(id: number): Promise<{
        message: string;
    }>;
}
