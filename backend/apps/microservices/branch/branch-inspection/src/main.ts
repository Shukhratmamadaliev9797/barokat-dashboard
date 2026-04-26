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
import { BranchInspectionModule } from './branch-inspection.module';
import { initOtel, shutdownOtel } from '@common/observability/otel';
import { DataSource } from 'typeorm';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';

async function bootstrap() {
  await initOtel('branch-inspection');
  const app = await NestFactory.create(BranchInspectionModule, {
    logger: ['error', 'warn', 'log'],
  });

  app.use(cookieParser());
  app.use((req: Request, _res: Response, next: NextFunction) => {
    const locale = normalizeLocale(req.headers['accept-language']);
    setRequestLocale(req, locale);
    next();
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
      process.env.BRANCH_INSPECTION_MIGRATIONS_RUN_ON_START ??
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
    title: 'Branch inspection service',
    description: 'API for branch inventory revision workflows.',
    version: '1.0',
  });
  const document = createSwaggerDocument(app, swaggerConfig);
  setupSwagger(app, document);

  await app.init();
  await app.get(PermissionSyncService).syncFromSwagger(document);

  const port = Number(
    process.env.BRANCH_INSPECTION_PORT ??
      process.env.OPERATIONS_PORT ??
      process.env.PORT ??
      6018,
  );
  await app.listen(port);
  console.log(`Branch inspection service running on port ${port}`);
}

void bootstrap();

process.on('SIGTERM', () => {
  void shutdownOtel();
});
