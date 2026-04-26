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
import { CoreSettingsModule } from './core-settings.module';
import { initOtel, shutdownOtel } from '@common/observability/otel';
import { DataSource } from 'typeorm';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';

async function bootstrap() {
  await initOtel('core-settings');
  const app = await NestFactory.create(CoreSettingsModule, {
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

  const autoMigrate =
    (
      process.env.CORE_SETTINGS_MIGRATIONS_RUN_ON_START ??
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
    title: 'Core settings service',
    description: 'API for global project settings like exchange rates.',
    version: '1.0',
  });
  const document = createSwaggerDocument(app, swaggerConfig);
  setupSwagger(app, document);

  await app.init();
  await app.get(PermissionSyncService).syncFromSwagger(document);

  const port = Number(
    process.env.CORE_SETTINGS_PORT ??
      process.env.OPERATIONS_PORT ??
      process.env.PORT ??
      6009,
  );
  await app.listen(port);
  console.log(`Core settings service running on port ${port}`);
}

void bootstrap();

process.on('SIGTERM', () => {
  void shutdownOtel();
});
