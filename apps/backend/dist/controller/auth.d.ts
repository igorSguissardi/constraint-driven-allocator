import { AuthService } from '../service/auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signIn(body: {
        email: string;
        password: string;
    }): Promise<{
        access_token: string;
    }>;
}
