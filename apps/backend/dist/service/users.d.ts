import { Repository } from 'typeorm';
import { Users } from '../models/entities/Users';
import { RequestAreas } from '../models/entities/RequestAreas';
export declare class UsersService {
    private readonly usersRepository;
    private readonly requestAreasRepository;
    constructor(usersRepository: Repository<Users>, requestAreasRepository: Repository<RequestAreas>);
    findAll(): Promise<Users[]>;
    findById(id: number): Promise<Users | null>;
    findByEmail(email: string): Promise<Users | null>;
    create(userData: {
        name?: string;
        email: string;
        password: string;
        role?: number;
        requestArea?: any;
        createdAt?: Date;
    }): Promise<Users>;
    update(id: number, updateData: {
        name?: string;
        email?: string;
        password?: string;
        role?: number;
        requestArea?: any;
    }): Promise<Users | null>;
    remove(id: number): Promise<{
        message: string;
    } | null>;
    findInactive(): Promise<Users[]>;
    reactivate(id: number): Promise<{
        message: string;
    } | null>;
}
