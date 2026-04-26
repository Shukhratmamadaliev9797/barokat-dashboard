import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
import { AuthResponseDto } from '../dto/auth-response.dto';
import { AuthValidateService } from './auth-validate.service';
import { AuthRefreshService } from './auth-refresh.service';
import { AuthSigningService } from './auth-signing.service';
export declare class AuthService {
    private readonly signing;
    private readonly validator;
    private readonly refresher;
    private readonly usersRepo;
    constructor(signing: AuthSigningService, validator: AuthValidateService, refresher: AuthRefreshService, usersRepo: Repository<User>);
    validateUser(username: string, password: string): Promise<User | null>;
    login(user: User): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    refresh(refreshToken: string): Promise<{
        user: User;
        tokens: {
            access_token: string;
            refresh_token: string;
        };
    }>;
    meFromToken(token: string): Promise<AuthResponseDto>;
    logout(): {
        message: string;
    };
}
