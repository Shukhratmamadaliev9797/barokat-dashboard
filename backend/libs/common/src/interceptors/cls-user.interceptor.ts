import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { Observable } from 'rxjs';

type Role = 'ADMIN' | 'DEALER' | 'AGENT';
type AuthUser = { id: number; role: Role };

function parseForwardedActorUserId(
  headers: Record<string, unknown> | undefined,
): number | null {
  const raw =
    headers?.['x-actor-user-id'] ??
    headers?.['X-Actor-User-Id'] ??
    headers?.['xActorUserId'];
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function parseForwardedActorUsername(
  headers: Record<string, unknown> | undefined,
): string | null {
  const raw =
    headers?.['x-actor-username'] ??
    headers?.['X-Actor-Username'] ??
    headers?.['xActorUsername'];
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (typeof value !== 'string') return null;
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}

@Injectable()
export class ClsUserInterceptor implements NestInterceptor {
  constructor(private readonly cls: ClsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const req = context.switchToHttp().getRequest<{
      id?: string;
      user?: (AuthUser & { username?: string }) | undefined;
      method?: string;
      originalUrl?: string;
      url?: string;
      ip?: string;
      headers?: Record<string, unknown>;
    }>();
    // JwtStrategy + JwtRoleGuard already validated and attached user
    const userId = req?.user?.id ?? parseForwardedActorUserId(req?.headers);
    if (userId) {
      this.cls.set('userId', userId);
    }
    const username =
      req?.user?.username ?? parseForwardedActorUsername(req?.headers);
    if (username) {
      this.cls.set('username', username);
    }

    this.cls.set('requestId', req?.id ?? null);
    this.cls.set('method', req?.method ?? null);
    this.cls.set('path', req?.originalUrl ?? req?.url ?? null);
    this.cls.set('ip', req?.ip ?? null);
    this.cls.set('userAgent', (req?.headers?.['user-agent'] as string) ?? null);
    this.cls.set(
      'serviceName',
      process.env.SERVICE_NAME ?? process.env.npm_package_name ?? 'unknown-service',
    );

    return next.handle();
  }
}
