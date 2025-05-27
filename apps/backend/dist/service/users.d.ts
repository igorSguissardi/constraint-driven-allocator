import { Repository } from 'typeorm';
import { Users } from '../models/entities/Users';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: Repository<Users>);
    findAll(): Promise<Users[]>;
    findOneBy(email: string): Promise<Users | null>;
    create(user: Partial<Users>): Promise<Users>;
}
