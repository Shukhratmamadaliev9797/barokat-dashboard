import { z } from 'zod';

const stringNumber = (defaultValue?: number) =>
  z
    .string()
    .optional()
    .transform((value) => (value?.trim() ? Number(value) : defaultValue))
    .refine((value) => value === undefined || !Number.isNaN(value), {
      message: 'Must be a number',
    });

export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).optional(),
  PORT: stringNumber(5000),
  GATEWAY_PORT: stringNumber(7000),
  MAIN_WAREHOUSE_PORT: stringNumber(6004),
  INSPECTION_PORT: stringNumber(6012),
  CLIENTS_PORT: stringNumber(6005),
  WORKERS_PORT: stringNumber(6006),
  BRANCH_PORT: stringNumber(6010),
  BRANCH_USER_PORT: stringNumber(6014),
  BRANCH_MOVEMENTS_PORT: stringNumber(6015),
  POS_PORT: stringNumber(6008),
  BRANCH_POS_PORT: stringNumber(6016),
  CORE_SETTINGS_PORT: stringNumber(6009),
  ONLINE_SHOP_PORT: stringNumber(6011),
  OPERATIONS_PORT: stringNumber(),

  DB_HOST: z.string().min(1),
  DB_PORT: stringNumber(5432),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB: z.string().min(1),
  DB_REPLICA_HOSTS: z.string().optional(),
  DB_REPLICA_PORT: stringNumber(5432),
  DB_REPLICA_USER: z.string().optional(),
  DB_REPLICA_PASSWORD: z.string().optional(),
  DB_REPLICA_DB: z.string().optional(),

  JWT_SECRET: z.string().min(1).optional(),
  JWT_EXPIRES: z.string().optional(),
  JWT_EXPIRES_IN: z.string().optional(),
  JWT_REFRESH_SECRET: z.string().optional(),
  JWT_REFRESH_EXPIRES: z.string().optional(),
  JWT_REFRESH_EXPIRES_IN: z.string().optional(),

  CORS_ORIGIN: z.string().optional(),

  SWAGGER_PROTECT: z.string().optional(),
  SWAGGER_USER: z.string().optional(),
  SWAGGER_PASSWORD: z.string().optional(),

  SUPER_ADMIN_USERNAME: z.string().optional(),
  SUPER_ADMIN_PASSWORD: z.string().optional(),
  SUPER_ADMIN_NAME: z.string().optional(),
  SUPER_ADMIN_SURNAME: z.string().optional(),

  REDIS_URL: z.string().optional(),
  REDIS_HOST: z.string().optional(),
  REDIS_PORT: z.string().optional(),
  REDIS_PASSWORD: z.string().optional(),
  CACHE_TTL_MS: stringNumber(30000),
  CACHE_MAX_ITEMS: stringNumber(500),

  RATE_LIMIT_TTL_MS: stringNumber(60000),
  RATE_LIMIT_LIMIT: stringNumber(120),
  GATEWAY_BODY_LIMIT: z.string().optional(),

  DB_STATEMENT_TIMEOUT_MS: stringNumber(5000),
  BULKHEAD_MAX_CONCURRENT: stringNumber(50),
  BULKHEAD_MAX_QUEUE: stringNumber(200),

  APP_SERVICE_URL: z.string().optional(),
  MAIN_WAREHOUSE_SERVICE_URL: z.string().optional(),
  INSPECTION_SERVICE_URL: z.string().optional(),
  CLIENTS_SERVICE_URL: z.string().optional(),
  WORKERS_SERVICE_URL: z.string().optional(),
  BRANCH_SERVICE_URL: z.string().optional(),
  BRANCH_USER_SERVICE_URL: z.string().optional(),
  BRANCH_MOVEMENTS_SERVICE_URL: z.string().optional(),
  POS_SERVICE_URL: z.string().optional(),
  BRANCH_POS_SERVICE_URL: z.string().optional(),
  CORE_SETTINGS_SERVICE_URL: z.string().optional(),
  ONLINE_SHOP_SERVICE_URL: z.string().optional(),
  MAIN_WAREHOUSE_MIGRATIONS_RUN_ON_START: z.string().optional(),
  INSPECTION_MIGRATIONS_RUN_ON_START: z.string().optional(),
  CLIENTS_MIGRATIONS_RUN_ON_START: z.string().optional(),
  WORKERS_MIGRATIONS_RUN_ON_START: z.string().optional(),
  BRANCH_MOVEMENTS_MIGRATIONS_RUN_ON_START: z.string().optional(),
  POS_MIGRATIONS_RUN_ON_START: z.string().optional(),
  BRANCH_POS_MIGRATIONS_RUN_ON_START: z.string().optional(),
  CORE_SETTINGS_MIGRATIONS_RUN_ON_START: z.string().optional(),
  ONLINE_SHOP_MIGRATIONS_RUN_ON_START: z.string().optional(),
  CORE_SETTINGS_RATE_EDITOR_USER_IDS: z.string().optional(),
  CORE_SETTINGS_RATE_EDITOR_USERNAMES: z.string().optional(),
  GATEWAY_JWT_ISSUER: z.string().optional(),
  GATEWAY_JWT_AUDIENCE: z.string().optional(),
  INTERNAL_SERVICE_SECRET: z.string().optional(),
  INTERNAL_SERVICE_ISSUER: z.string().optional(),
  INTERNAL_SERVICE_AUDIENCE: z.string().optional(),

  OTEL_ENABLED: z.string().optional(),
  OTEL_EXPORTER_OTLP_ENDPOINT: z.string().optional(),
  OTEL_METRICS_ENDPOINT: z.string().optional(),
  OTEL_METRICS_EXPORT_INTERVAL_MS: stringNumber(60000),
  OTEL_LOG_LEVEL: z.string().optional(),
});

export function validateEnv(config: Record<string, unknown>) {
  const result = EnvSchema.safeParse(config);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join(', ');
    throw new Error(`Environment validation error: ${issues}`);
  }
  return result.data;
}
