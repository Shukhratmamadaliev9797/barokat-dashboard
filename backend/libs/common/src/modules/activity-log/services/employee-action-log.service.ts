import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeActionLog } from '../entities/employee-action-log.entity';

type AuditRecord = Record<string, unknown>;

export type EmployeeActionLogCreateInput = {
  actorUserId?: number | null;
  actorUsername?: string | null;
  service: string;
  module: string;
  action: string;
  entityType: string;
  entityId: string | number;
  requestId?: string | null;
  method?: string | null;
  path?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  success?: boolean;
  statusCode?: number | null;
  beforeData?: unknown;
  afterData?: unknown;
  diff?: unknown;
  meta?: unknown;
};

export type EmployeeActionLogListQuery = {
  actorUserId?: number;
  module?: string;
  action?: string;
  entityType?: string;
  entityId?: string;
  from?: string;
  to?: string;
  limit?: number;
  offset?: number;
};

const MAX_LIMIT = 200;
const DEFAULT_LIMIT = 50;
const MAX_DEPTH = 6;
const MAX_ARRAY_LENGTH = 40;
const MAX_OBJECT_KEYS = 80;
const MAX_STRING_LENGTH = 2000;

const SENSITIVE_KEY_PARTS = [
  'password',
  'pass',
  'token',
  'cookie',
  'authorization',
  'secret',
  'apiKey',
  'api_key',
  'verificationCode',
  'verification_code',
];

function normalizeWord(value: string | null | undefined): string {
  return (value ?? '').trim().toLowerCase();
}

function isSensitiveKey(key: string): boolean {
  const lowered = normalizeWord(key);
  return SENSITIVE_KEY_PARTS.some((part) => lowered.includes(part.toLowerCase()));
}

function clampLimit(value?: number): number {
  if (!Number.isFinite(value)) return DEFAULT_LIMIT;
  return Math.max(1, Math.min(MAX_LIMIT, Number(value)));
}

function clampOffset(value?: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Number(value));
}

function toIsoDateMaybe(value?: string): Date | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function sanitizeValue(
  value: unknown,
  depth = 0,
  seen = new WeakSet<object>(),
): unknown {
  if (value === null || value === undefined) return value;
  if (depth > MAX_DEPTH) return '[max-depth]';

  if (typeof value === 'string') {
    if (value.length <= MAX_STRING_LENGTH) return value;
    return `${value.slice(0, MAX_STRING_LENGTH)}...[truncated]`;
  }

  if (typeof value === 'number' || typeof value === 'boolean') return value;

  if (Array.isArray(value)) {
    const sliced = value.slice(0, MAX_ARRAY_LENGTH);
    return sliced.map((item) => sanitizeValue(item, depth + 1, seen));
  }

  if (typeof value === 'object') {
    const source = value as Record<string, unknown>;
    if (seen.has(source)) return '[circular]';
    seen.add(source);

    const output: Record<string, unknown> = {};
    const entries = Object.entries(source).slice(0, MAX_OBJECT_KEYS);

    for (const [key, item] of entries) {
      if (isSensitiveKey(key)) {
        output[key] = '[redacted]';
        continue;
      }
      output[key] = sanitizeValue(item, depth + 1, seen);
    }
    return output;
  }

  return String(value);
}

function toRecordOrNull(value: unknown): AuditRecord | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  return sanitizeValue(value) as AuditRecord;
}

function buildShallowDiff(
  beforeData: AuditRecord | null,
  afterData: AuditRecord | null,
): AuditRecord | null {
  if (!beforeData || !afterData) return null;

  const keys = new Set([
    ...Object.keys(beforeData),
    ...Object.keys(afterData),
  ]);

  const diff: AuditRecord = {};
  for (const key of keys) {
    const left = beforeData[key];
    const right = afterData[key];
    if (JSON.stringify(left) !== JSON.stringify(right)) {
      diff[key] = { before: left ?? null, after: right ?? null };
    }
  }

  return Object.keys(diff).length > 0 ? diff : null;
}

@Injectable()
export class EmployeeActionLogService {
  constructor(
    @InjectRepository(EmployeeActionLog)
    private readonly actionLogs: Repository<EmployeeActionLog>,
  ) {}

  async create(input: EmployeeActionLogCreateInput): Promise<void> {
    const beforeData = toRecordOrNull(input.beforeData);
    const afterData = toRecordOrNull(input.afterData);
    const preparedDiff =
      toRecordOrNull(input.diff) ?? buildShallowDiff(beforeData, afterData);
    const preparedMeta = toRecordOrNull(input.meta);

    const entity = this.actionLogs.create({
      actorUserId: input.actorUserId ?? null,
      actorUsername: input.actorUsername?.trim() || null,
      service: input.service.trim() || 'unknown-service',
      module: input.module.trim() || 'unknown-module',
      action: input.action.trim() || 'unknown-action',
      entityType: input.entityType.trim() || 'unknown-entity',
      entityId: String(input.entityId ?? 'unknown'),
      requestId: input.requestId?.trim() || null,
      method: input.method?.trim().toUpperCase() || null,
      path: input.path?.trim() || null,
      ip: input.ip?.trim() || null,
      userAgent: input.userAgent?.trim() || null,
      success: input.success ?? true,
      statusCode: input.statusCode ?? null,
      beforeData,
      afterData,
      diff: preparedDiff,
      meta: preparedMeta,
    });

    await this.actionLogs.save(entity);
  }

  async list(query: EmployeeActionLogListQuery): Promise<{
    total: number;
    limit: number;
    offset: number;
    results: EmployeeActionLog[];
  }> {
    const limit = clampLimit(query.limit);
    const offset = clampOffset(query.offset);

    const qb = this.actionLogs
      .createQueryBuilder('log')
      .orderBy('log.createdAt', 'DESC')
      .take(limit)
      .skip(offset);

    if (Number.isInteger(query.actorUserId) && (query.actorUserId ?? 0) > 0) {
      qb.andWhere('log.actorUserId = :actorUserId', {
        actorUserId: query.actorUserId,
      });
    }
    if (query.module?.trim()) {
      qb.andWhere('LOWER(log.module) = LOWER(:module)', {
        module: query.module.trim(),
      });
    }
    if (query.action?.trim()) {
      qb.andWhere('LOWER(log.action) = LOWER(:action)', {
        action: query.action.trim(),
      });
    }
    if (query.entityType?.trim()) {
      qb.andWhere('LOWER(log.entityType) = LOWER(:entityType)', {
        entityType: query.entityType.trim(),
      });
    }
    if (query.entityId?.trim()) {
      qb.andWhere('log.entityId = :entityId', {
        entityId: query.entityId.trim(),
      });
    }

    const from = toIsoDateMaybe(query.from);
    if (from) {
      qb.andWhere('log.createdAt >= :from', { from });
    }

    const to = toIsoDateMaybe(query.to);
    if (to) {
      qb.andWhere('log.createdAt <= :to', { to });
    }

    const [results, total] = await qb.getManyAndCount();
    return { total, limit, offset, results };
  }

  async listByActor(
    actorUserId: number,
    query: Omit<EmployeeActionLogListQuery, 'actorUserId'>,
  ) {
    return this.list({ ...query, actorUserId });
  }
}
