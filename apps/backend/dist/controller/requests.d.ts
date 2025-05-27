import { RequestsService } from '../service/requests';
import { Requests } from '../models/entities/Requests';
import { CreateRequestDto, UpdateRequestDto } from '../dto/request.dto';
export declare class RequestsController {
    private readonly requestsService;
    constructor(requestsService: RequestsService);
    findAll(): Promise<Requests[]>;
    findByCurrentUser(user: any): Promise<Requests[]>;
    findByUserId(userId: number): Promise<Requests[]>;
    findByProjectId(projectId: number): Promise<Requests[]>;
    findById(id: number): Promise<Requests>;
    create(dto: CreateRequestDto, user: any): Promise<Requests>;
    update(id: number, dto: UpdateRequestDto, user: any): Promise<Requests>;
    delete(id: number): Promise<{
        message: string;
    }>;
}
