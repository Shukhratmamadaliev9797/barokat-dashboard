import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { PermissionSyncService } from '@access-control/index';
import { HttpExceptionFilter } from '@common/filters/http-exception.filter';
import {
  buildSwaggerConfig,
  createSwaggerDocument,
  normalizeLocale,
  setRequestLocale,
  setupSwagger,
} from '@common/utils';
import { WorkersModule } from './workers.module';
import { initOtel, shutdownOtel } from '@common/observability/otel';
import { DataSource } from 'typeorm';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';
import { AccessControlSeeder } from './modules/access-control/services/access-control.seeder';
import { SuperAdminSeeder } from './modules/access-control/services/super-admin.seeder';

async function bootstrap() {
  await initOtel('workers');
  const app = await NestFactory.create(WorkersModule, {
    logger: ['error', 'warn', 'log'],
  });

  app.use(cookieParser());
  app.use((req: Request, _res: Response, next: NextFunction) => {
    const locale = normalizeLocale(req.headers['accept-language']);
    setRequestLocale(req, locale);
    next();
  });
  const corsOriginEnv = process.env.CORS_ORIGIN ?? '';
  const allowedOrigins = corsOriginEnv
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  app.enableCors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : false,
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Accept',
      'X-Requested-With',
      'Origin',
      'X-Access-Token',
      'X-CSRF-Token',
    ],
    exposedHeaders: ['Content-Disposition'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  const autoMigrate = (
    process.env.WORKERS_MIGRATIONS_RUN_ON_START ??
    process.env.MIGRATIONS_RUN_ON_START ??
    'false'
  ).toLowerCase() === 'true';

  if (autoMigrate) {
    const dataSource = app.get(DataSource);
    if (!dataSource.isInitialized) {
      await dataSource.initialize();
    }
    await dataSource.runMigrations({ transaction: 'all' });
  }

  const swaggerConfig = buildSwaggerConfig({
    title: 'Workers service',
    description: 'API for users, roles and permissions.',
    version: '1.0',
  });
  const document = createSwaggerDocument(app, swaggerConfig);
  setupSwagger(app, document);

  await app.init();
  await app.get(PermissionSyncService).syncFromSwagger(document);
  await app.get(AccessControlSeeder).ensureRoles();
  await app.get(SuperAdminSeeder).ensureSuperAdmin();

  const port = Number(
    process.env.WORKERS_PORT ??
      process.env.OPERATIONS_PORT ??
      process.env.PORT ??
      6006,
  );
  await app.listen(port);
  console.log(`Workers service running on port ${port}`);
}

void bootstrap();

process.on('SIGTERM', () => {
  void shutdownOtel();
});
