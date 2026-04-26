import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { User } from '@common/entities/user.entity';

type AccessPayload = {
  sub: number;
  username: string;
};

@Injectable()
export class UserAuthSigningService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async signTokens(user: Pick<User, 'id' | 'username'>): Promise<{
    access_token: string;
    refresh_token: string;
  }> {
    const payload: AccessPayload = {
      sub: user.id,
      username: user.username,
    };

    const accessSecret = this.config.get<string>('JWT_SECRET') ?? 'changeme';
    const refreshSecret =
      this.config.get<string>('JWT_REFRESH_SECRET') ?? 'changeme';
    const accessExpires =
      this.config.get<string>('JWT_EXPIRES') ??
      this.config.get<string>('JWT_EXPIRES_IN') ??
      '5h';
    const refreshExpires =
      this.config.get<string>('JWT_REFRESH_EXPIRES') ??
      this.config.get<string>('JWT_REFRESH_EXPIRES_IN') ??
      '7d';

    const [access_token, refresh_token] = await Promise.all([
      this.jwt.signAsync(payload, {
        secret: accessSecret,
        expiresIn: accessExpires,
      }),
      this.jwt.signAsync(payload, {
        secret: refreshSecret,
        expiresIn: refreshExpires,
      }),
    ]);

    return { access_token, refresh_token };
  }
}
