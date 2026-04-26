import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '@common/entities/user.entity';

@Injectable()
export class AuthBaseService {
  constructor(
    protected readonly jwt: JwtService,
    protected readonly config: ConfigService,
    @InjectRepository(User) protected readonly usersRepo: Repository<User>,
  ) {}

  protected get accessSecret(): string {
    return this.config.get<string>('JWT_SECRET', { infer: true }) || 'changeme';
  }

  protected get refreshSecret(): string {
    return (
      this.config.get<string>('JWT_REFRESH_SECRET', { infer: true }) ||
      'changeme'
    );
  }

  protected get accessExpires(): string {
    return (
      this.config.get<string>('JWT_EXPIRES') ||
      this.config.get<string>('JWT_EXPIRES_IN') ||
      '5h'
    );
  }

  protected get refreshExpires(): string {
    return (
      this.config.get<string>('JWT_REFRESH_EXPIRES') ||
      this.config.get<string>('JWT_REFRESH_EXPIRES_IN') ||
      '7d'
    );
  }
}
