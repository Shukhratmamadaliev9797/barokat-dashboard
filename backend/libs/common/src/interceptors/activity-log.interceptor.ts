import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request, Response } from 'express';
import { ClsService } from 'nestjs-cls';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { MODULE_PERMISSIONS_KEY } from '@access-control/decorators/module-permission.decorator';
import type { ModulePermissionRequirement } from '@access-control/types/module-permission-requirement';
import { EmployeeActionLogService } from '@common/modules/activity-log/services/employee-action-log.service';

type AuthUser = {
  id?: number;
  username?: string;
};

type RequestWithAuth = Request & {
  id?: string;
  user?: AuthUser;
};

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function normalizeName(value: string | null | undefined, fallback: string): string {
  const normalized = (value ?? '').trim().toLowerCase();
  return normalized || fallback;
}

function deriveModuleFromPath(path: string): string {
  const cleaned = path.split('?')[0] ?? '';
  const tokens = cleaned.split('/').filter(Boolean);
  const apiIndex = tokens.findIndex((token) => token.toLowerCase() === 'api');
  const moduleToken = apiIndex >= 0 ? tokens[apiIndex + 1] : tokens[0];
  return normalizeName(moduleToken, 'unknown-module');
}

function deriveActionFromMethod(method: string): string {
  switch (method.toUpperCase()) {
    case 'POST':
      return 'create';
    case 'PUT':
    case 'PATCH':
      return 'update';
    case 'DELETE':
      return 'delete';
    default:
      return 'unknown-action';
  }
}

function singularize(value: string): string {
  if (value.endsWith('ies')) return `${value.slice(0, -3)}y`;
  if (value.endsWith('ses')) return value.slice(0, -2);
  if (value.endsWith('s') && value.length > 1) return value.slice(0, -1);
  return value;
}

function pickFirstId(value: unknown): string | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }
  if (typeof value === 'string' && value.trim()) return value.trim();
  return null;
}

function resolveEntityId(req: RequestWithAuth, data: unknown): string {
  const fromParams =
    pickFirstId(req.params?.id) ??
    pickFirstId(req.params?.bookId) ??
    pickFirstId(req.params?.variantId) ??
    pickFirstId(req.params?.userId) ??
    pickFirstId(req.params?.branchId);
  if (fromParams) return fromParams;

  if (data && typeof data === 'object') {
    const source = data as Record<string, unknown>;
    const fromBody =
      pickFirstId(source.id) ??
      pickFirstId((source.user as Record<string, unknown> | undefined)?.id) ??
      pickFirstId((source.result as Record<string, unknown> | undefined)?.id);
    if (fromBody) return fromBody;
  }

  return 'unknown';
}

function serializeError(error: unknown): Record<string, unknown> {
  if (!error || typeof error !== 'object') return { message: String(error) };
  const e = error as Record<string, unknown>;
  return {
    name: typeof e.name === 'string' ? e.name : 'Error',
    message: typeof e.message === 'string' ? e.message : 'Unknown error',
    statusCode:
      typeof e.status === 'number'
        ? e.status
        : typeof e.statusCode === 'number'
          ? e.statusCode
          : 500,
  };
}

@Injectable()
export class ActivityLogInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly cls: ClsService,
    private readonly actionLogs: EmployeeActionLogService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') return next.handle();

    const req = context.switchToHttp().getRequest<RequestWithAuth>();
    const res = context.switchToHttp().getResponse<Response>();
    const method = (req.method ?? 'GET').toUpperCase();
    if (!WRITE_METHODS.has(method)) return next.handle();

    const path = req.originalUrl ?? req.url ?? req.path ?? '';
    const permissionRequirements =
      this.reflector.getAllAndOverride<ModulePermissionRequirement[]>(
        MODULE_PERMISSIONS_KEY,
        [context.getHandler(), context.getClass()],
      ) ?? [];
    const firstRequirement = permissionRequirements[0];

    const moduleName = normalizeName(
      firstRequirement?.module,
      deriveModuleFromPath(path),
    );
    const actionName = normalizeName(
      firstRequirement?.action,
      deriveActionFromMethod(method),
    );
    const entityType = singularize(moduleName);

    const clsUserId = this.cls.get<number>('userId');
    const actorUserId =
      (typeof clsUserId === 'number' ? clsUserId : undefined) ??
      (typeof req.user?.id === 'number' ? req.user.id : undefined) ??
      null;
    const actorUsername =
      this.cls.get<string>('username') ??
      req.user?.username ??
      null;
    const requestId =
      this.cls.get<string>('requestId') ??
      req.id ??
      null;
    const ip =
      this.cls.get<string>('ip') ??
      req.ip ??
      null;
    const userAgent =
      this.cls.get<string>('userAgent') ??
      ((req.headers['user-agent']) ?? null);
    const service =
      this.cls.get<string>('serviceName') ??
      process.env.SERVICE_NAME ??
      process.env.npm_package_name ??
      'unknown-service';

    const meta = {
      params: req.params ?? {},
      query: req.query ?? {},
      body: req.body ?? {},
    };

    return next.handle().pipe(
      tap((data) => {
        void this.actionLogs.create({
          actorUserId,
          actorUsername,
          service,
          module: moduleName,
          action: actionName,
          entityType,
          entityId: resolveEntityId(req, data),
          requestId,
          method,
          path,
          ip,
          userAgent,
          statusCode: res.statusCode ?? 200,
          success: true,
          afterData: data,
          meta,
        });
      }),
      catchError((error) => {
        const serializedError = serializeError(error);
        void this.actionLogs.create({
          actorUserId,
          actorUsername,
          service,
          module: moduleName,
          action: actionName,
          entityType,
          entityId: resolveEntityId(req, null),
          requestId,
          method,
          path,
          ip,
          userAgent,
          statusCode:
            typeof serializedError.statusCode === 'number'
              ? serializedError.statusCode
              : 500,
          success: false,
          meta: {
            ...meta,
            error: serializedError,
          },
        });
        return throwError(() => error);
      }),
    );
  }
}

