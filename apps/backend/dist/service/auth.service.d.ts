import { UsersService } from "./users";
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from "src/dto/user/create-user.dto";
export declare class AuthService {
    private usersService;
    private jwtService;
    saltOrRounds: number;
    constructor(usersService: UsersService, jwtService: JwtService);
    signIn(email: string, password: string): Promise<{
        access_token: string;
    }>;
    signUp(payload: CreateUserDto): Promise<import("../models/entities/Users").Users>;
}
