import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './modules/app/app.module';
import { initOtel, shutdownOtel } from '@common/observability/otel';
import { HttpExceptionFilter } from '@common/filters/http-exception.filter';
import {
  buildSwaggerConfig,
  createSwaggerDocument,
  normalizeLocale,
  setRequestLocale,
  setupSwagger,
} from '@common/utils';
import * as express from 'express';
import type { NextFunction, Request, Response } from 'express';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  await initOtel('gateway');
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const port = Number(config.get('GATEWAY_PORT') ?? 7000);
  const bodyLimit = config.get<string>('GATEWAY_BODY_LIMIT') ?? '1mb';
  app.use(express.json({ limit: bodyLimit }));
  app.use(express.urlencoded({ extended: true, limit: bodyLimit }));
  app.use(cookieParser());
  app.use((req: Request, _res: Response, next: NextFunction) => {
    const locale = normalizeLocale(req.headers['accept-language']);
    setRequestLocale(req, locale);
    next();
  });

  const corsOriginEnv = config.get<string>('CORS_ORIGIN') ?? '';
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
  app.setGlobalPrefix('api');

  const swaggerConfig = buildSwaggerConfig({
    title: 'API Gateway',
    description: 'Public gateway for backend microservices and monolith fallback.',
    version: '1.0',
  });
  const document = createSwaggerDocument(app, swaggerConfig);
  setupSwagger(app, document);

  await app.listen(port);
  console.log(`Gateway running on port ${port}`);
}

void bootstrap();

process.on('SIGTERM', () => {
  void shutdownOtel();
});
