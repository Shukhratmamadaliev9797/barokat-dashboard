import { AuthResponseDto } from './dto/auth-response.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RefreshAuthDto } from './dto/refresh-auth.dto';
import { AuthService } from './services/auth.service';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    login(dto: LoginAuthDto): Promise<AuthResponseDto>;
    refresh(dto: RefreshAuthDto): Promise<AuthResponseDto>;
    me(headers: Record<string, string | string[] | undefined>): Promise<AuthResponseDto>;
}
