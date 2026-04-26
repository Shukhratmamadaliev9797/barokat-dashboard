import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
export declare class AuthBaseService {
    protected readonly jwt: JwtService;
    protected readonly config: ConfigService;
    protected readonly usersRepo: Repository<User>;
    constructor(jwt: JwtService, config: ConfigService, usersRepo: Repository<User>);
    protected get accessSecret(): string;
    protected get refreshSecret(): string;
    protected get accessExpires(): string;
    protected get refreshExpires(): string;
}
