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
import { BranchPosServiceModule } from './branch-pos.module';
import { initOtel, shutdownOtel } from '@common/observability/otel';
import { DataSource } from 'typeorm';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';

async function bootstrap() {
  await initOtel('branch-pos');
  const app = await NestFactory.create(BranchPosServiceModule, {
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
    process.env.BRANCH_POS_MIGRATIONS_RUN_ON_START ??
    process.env.POS_MIGRATIONS_RUN_ON_START ??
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
    title: 'Branch POS service',
    description: 'API for branch POS sales and returns.',
    version: '1.0',
  });
  const document = createSwaggerDocument(app, swaggerConfig);
  setupSwagger(app, document);

  await app.init();
  await app.get(PermissionSyncService).syncFromSwagger(document);

  const port = Number(
    process.env.BRANCH_POS_PORT ??
    process.env.PORT ??
    6016,
  );
  await app.listen(port);
  console.log(`Branch POS service running on port ${port}`);
}

void bootstrap();

process.on('SIGTERM', () => {
  void shutdownOtel();
});
