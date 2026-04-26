import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
import { AuthBaseService } from './auth-base.service';
import { AuthSigningService } from './auth-signing.service';
export declare class AuthRefreshService extends AuthBaseService {
    private readonly signing;
    constructor(jwt: JwtService, config: ConfigService, usersRepo: Repository<User>, signing: AuthSigningService);
    refresh(refreshToken: string): Promise<{
        user: User;
        tokens: {
            access_token: string;
            refresh_token: string;
        };
    }>;
}
