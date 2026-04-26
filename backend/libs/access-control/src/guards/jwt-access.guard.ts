import {
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { AccessControlService } from '../services/access-control.service';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { PUBLIC_PATHS } from '../constants/public-paths';
import { User } from '@common/entities/user.entity';
import { PolicyService } from '@policy/services/policy.service';

type RequestWithUser = Request & { user?: User };
type CookieMap = Record<string, string | undefined>;
type RequestWithCookies = RequestWithUser & {
  cookies?: CookieMap | undefined;
};

@Injectable()
export class JwtAccessGuard extends AuthGuard('jwt') {
  constructor(
    private readonly reflector: Reflector,
    private readonly accessControl: AccessControlService,
    private readonly policy: PolicyService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<RequestWithCookies>();
    const method = (req.method || '').toUpperCase();
    const url = req.path || req.url || '';

    if (method === 'OPTIONS') return true;

    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic || PUBLIC_PATHS.some((rx) => rx.test(url))) return true;

    const internalDecision = await this.tryInternalAuth(req);
    if (internalDecision !== null) return internalDecision;

    await super.canActivate(context);

    const user = req.user;
    if (!user) throw new UnauthorizedException('Avtorizatsiya talab qilinadi.');

    this.enforceCsrf(req, method);

    const decision = this.policy.decide({
      userId: user.id,
      roleId: user.roleId,
      role: user.role,
      method,
      path: url,
    });

    if (decision !== 'allow') {
      throw new ForbiddenException('Ushbu amal uchun ruxsat yo\'q');
    }

    return true;
  }

  private enforceCsrf(req: RequestWithCookies, method: string): void {
    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return;

    const enforce =
      (this.config.get<string>('AUTH_CSRF_ENFORCE', { infer: true }) ??
        ((process.env.NODE_ENV ?? 'development') === 'production'
          ? 'true'
          : 'false')) === 'true';

    if (!enforce) return;

    const cookies =
      typeof req.cookies === 'object' && req.cookies !== null
        ? (req.cookies as CookieMap)
        : undefined;

    const accessCookie = (cookies?.access_token ?? '').trim();
    const hasAccessCookie = accessCookie.length > 0;
    if (!hasAccessCookie) return;

    const csrfCookie = (cookies?.csrf_token ?? '').trim();
    const headerToken = (req.headers['x-csrf-token'] ??
      req.headers['X-CSRF-Token'] ??
      req.headers['xCsrfToken']) as string | undefined;
    const csrfHeader = (headerToken ?? '').toString().trim();

    if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
      throw new ForbiddenException('CSRF token missing or invalid');
    }
  }

  private async tryInternalAuth(
    req: RequestWithUser,
  ): Promise<boolean | null> {
    const token = readInternalToken(req);
    if (!token) return null;

    const secret = this.config.get<string>('INTERNAL_SERVICE_SECRET', { infer: true });
    if (!secret) {
      throw new UnauthorizedException('Internal token is not configured');
    }

    try {
      await this.jwt.verifyAsync(token, {
        secret,
        issuer: this.config.get<string>('INTERNAL_SERVICE_ISSUER', { infer: true }),
        audience: this.config.get<string>('INTERNAL_SERVICE_AUDIENCE', { infer: true }),
      });
      return true;
    } catch {
      throw new UnauthorizedException('Invalid internal token');
    }
  }
}

function readInternalToken(req: Request): string | null {
  const raw =
    (req.headers['x-internal-token'] as string | undefined) ??
    (req.headers['X-Internal-Token'] as string | undefined) ??
    (req.headers['xInternalToken'] as string | undefined);

  if (!raw || !raw.trim()) return null;
  return raw.trim();
}
