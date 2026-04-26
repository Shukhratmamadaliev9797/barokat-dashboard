import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

type RequestWithCookies = Request & {
  cookies?: Record<string, string | undefined>;
  user?: { id: number; username: string };
};

const PUBLIC_PATHS = [
  /^\/health$/i,
  /^\/ready$/i,
  /^\/api\/health$/i,
  /^\/api\/ready$/i,
  /^\/deploy-diagnostics$/i,
  /^\/api\/deploy-diagnostics$/i,
  /^\/api\/docs/i,
  /^\/api\/docs-json/i,
  /^\/api-json/i,
  /^\/api\/auth\/login$/i,
  /^\/api\/auth\/refresh$/i,
  /^\/api\/uploads(\/.*)?$/i,
  /^\/uploads(\/.*)?$/i,
  /^\/api\/authors\/public(?:\?.*)?$/i,
  /^\/authors\/public(?:\?.*)?$/i,
  /^\/api\/image-proxy\/barakot\/[^/?#]+(?:\?.*)?$/i,
  /^\/image-proxy\/barakot\/[^/?#]+(?:\?.*)?$/i,
  /^\/api\/online-clients\/health(?:\?.*)?$/i,
  /^\/api\/online-clients\/ready(?:\?.*)?$/i,
  /^\/api\/online-clients\/register(?:\?.*)?$/i,
  /^\/api\/online-clients\/resolve(?:\?.*)?$/i,
  /^\/api\/online-clients\/send-code(?:\?.*)?$/i,
  /^\/api\/online-clients\/verify-code(?:\?.*)?$/i,
];

@Injectable()
export class GatewayJwtGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<RequestWithCookies>();
    const path = req.originalUrl || req.url || '';
    if (PUBLIC_PATHS.some((rx) => rx.test(path))) return true;

    const cookieToken = (req.cookies?.access_token as string | undefined)?.trim();
    const authHeader = req.headers['authorization'];
    const headerToken =
      typeof authHeader === 'string' && authHeader.trim().length > 0
        ? authHeader.trim()
        : undefined;

    if (!cookieToken && !headerToken) {
      throw new UnauthorizedException('Authorization header missing');
    }

    const rawToken = cookieToken ?? headerToken!;
    const token = rawToken.startsWith('Bearer ')
      ? rawToken.slice('Bearer '.length)
      : rawToken;

    if (!token) throw new UnauthorizedException('Token missing');

    try {
      const payload = await this.jwt.verifyAsync<{ sub: number; username: string }>(token, {
        issuer: process.env.GATEWAY_JWT_ISSUER,
        audience: process.env.GATEWAY_JWT_AUDIENCE,
      });
      if (Number.isInteger(payload?.sub) && payload.sub > 0) {
        req.user = {
          id: Number(payload.sub),
          username: payload.username ?? String(payload.sub),
        };
      }
      return true;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
