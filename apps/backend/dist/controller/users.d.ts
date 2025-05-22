import { UsersService } from '../service/users';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<import("../models/entities/Users").Users[]>;
}
