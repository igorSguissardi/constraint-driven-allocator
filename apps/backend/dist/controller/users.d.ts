import { UsersService } from '../service/users';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<import("../models/entities/Users").Users[]>;
    create(body: {
        name?: string;
        email: string;
        password: string;
        role?: number;
        requestArea?: any;
    }): Promise<import("../models/entities/Users").Users>;
}
