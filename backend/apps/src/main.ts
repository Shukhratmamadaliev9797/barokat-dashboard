import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import * as express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { join } from 'path';
import {
  buildSwaggerConfig,
  createSwaggerDocument,
  normalizeLocale,
  printEntities,
  setRequestLocale,
  setupSwagger,
} from '@common/utils';
import { HttpExceptionFilter } from '@common/filters/http-exception.filter';
import { PermissionSyncService } from '@access-control/index';
import { AppModule } from './app.module';
import { AccessControlSeeder } from './modules/access-control/services/access-control.seeder';
import { SuperAdminSeeder } from './modules/access-control/services/super-admin.seeder';
import { initOtel, shutdownOtel } from '@common/observability/otel';
import { DataSource } from 'typeorm';

async function bootstrap() {
  await initOtel('app');
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
  });

  app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

  app.use(cookieParser());
  app.use((req: Request, _res: Response, next: NextFunction) => {
    const locale = normalizeLocale(req.headers['accept-language']);
    setRequestLocale(req, locale);
    next();
  });

  const env = process.env.CORS_ORIGIN ?? '';
  const allowedOrigins: string[] = env
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (allowedOrigins.length === 0) {
    console.warn(
      'CORS is not enabled because CORS_ORIGIN is empty. Cross-origin browser requests will be blocked by default.',
    );
  }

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
  const swaggerConfig = buildSwaggerConfig({
    title: 'Smart City Backend',
    description: 'Smart City backend API documentation',
    version: '1.0',
  });
  const document = createSwaggerDocument(app, swaggerConfig);
  setupSwagger(app, document);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  const isProd = (process.env.NODE_ENV ?? 'development') === 'production';
  const autoMigrate = (
    process.env.MIGRATIONS_RUN_ON_START ?? (isProd ? 'false' : 'true')
  ).toLowerCase() === 'true';

  if (autoMigrate) {
    const dataSource = app.get(DataSource);
    if (!dataSource.isInitialized) {
      await dataSource.initialize();
    }
    await dataSource.runMigrations({ transaction: 'all' });
  }

  await app.init();
  printEntities(app);
  await app.get(PermissionSyncService).syncFromSwagger(document);
  await app.get(AccessControlSeeder).ensureRoles();
  await app.get(SuperAdminSeeder).ensureSuperAdmin();

  const port = Number(process.env.PORT ?? 5000);
  await app.listen(port);
}

bootstrap()
  .then(() => {
    console.log(`Application is running on: ${process.env.PORT ?? 5000}`);
  })
  .catch((error) => {
    console.error('Error during application bootstrap:', error);
  });

process.on('SIGTERM', () => {
  void shutdownOtel();
});
