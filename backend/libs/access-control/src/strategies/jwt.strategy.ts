import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';

type JwtAccessPayload = {
  sub: number;
  username: string;
};

function flexibleTokenExtractor(req: Request): string | null {
  if (!req) return null;

  const cookieToken = req.cookies?.access_token as string | undefined;
  if (cookieToken && cookieToken.trim().length > 0) {
    return cookieToken.trim();
  }

  const rawAuth =
    req.headers['authorization'] ??
    (req.headers['Authorization'] as string | undefined) ??
    (req.headers['AUTHORIZATION'] as string | undefined);

  const xToken =
    (req.headers['x-access-token'] as string | undefined) ??
    (req.headers['X-Access-Token'] as string | undefined) ??
    (req.headers['xAccessToken'] as string | undefined);

  const source = (rawAuth && rawAuth.trim()) || (xToken && xToken.trim());
  if (!source) return null;

  const parts = source.split(/\s+/);
  const token = parts[parts.length - 1];
  return token || null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    configService: ConfigService,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([flexibleTokenExtractor]),
      ignoreExpiration: false,
      secretOrKey:
        configService.get<string>('JWT_SECRET', { infer: true }) || 'changeme',
    });
  }

  async validate(payload: JwtAccessPayload): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id: payload.sub, isActive: true, employmentStatus: 'active' },
    });
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}
