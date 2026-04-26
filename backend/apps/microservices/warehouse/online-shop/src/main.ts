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
import { OnlineShopModule } from './online-shop.module';
import { initOtel, shutdownOtel } from '@common/observability/otel';
import { DataSource, type Repository } from 'typeorm';
import cookieParser from 'cookie-parser';
import { mkdirSync } from 'fs';
import { static as expressStatic } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { resolveUploadsRoot } from './uploads-path.util';
import { Role } from '@access-control/entities/role.entity';
import { Permission } from '@access-control/entities/permission.entity';

async function bootstrap() {
  await initOtel('online-shop');
  const app = await NestFactory.create(OnlineShopModule, {
    logger: ['error', 'warn', 'log'],
  });

  app.use(cookieParser());
  const uploadsRoot = resolveUploadsRoot();
  mkdirSync(uploadsRoot, { recursive: true });
  app.use('/uploads', expressStatic(uploadsRoot));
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
      process.env.ONLINE_SHOP_MIGRATIONS_RUN_ON_START ??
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
    title: 'Online Shop service',
    description:
      'API for online clients auth and online orders checkout lifecycle.',
    version: '1.0',
  });
  const document = createSwaggerDocument(app, swaggerConfig);
  setupSwagger(app, document);

  await app.init();
  await app.get(PermissionSyncService).syncFromSwagger(document);
  await ensureDefaultRoles(app.get(DataSource));

  const port = Number(
    process.env.ONLINE_SHOP_PORT ??
      process.env.OPERATIONS_PORT ??
      process.env.PORT ??
      6011,
  );
  await app.listen(port);
  console.log(`Online Shop service running on port ${port}`);
}

type RoleSeed = {
  name: string;
  permissionIds: number[];
};

async function ensureDefaultRoles(dataSource: DataSource): Promise<void> {
  const permissionRepo = dataSource.getRepository(Permission);
  const roleRepo = dataSource.getRepository(Role);
  const permissions = await permissionRepo.find({
    where: { isActive: true },
    select: { id: true, method: true, path: true },
  });

  const roleSeeds: RoleSeed[] = [
    {
      name: 'admin',
      permissionIds: permissions
        .filter(
          (permission) =>
            !permission.path.startsWith('/api/users') &&
            !permission.path.startsWith('/api/roles') &&
            !permission.path.startsWith('/api/permissions'),
        )
        .map((permission) => permission.id),
    },
    {
      name: 'user',
      permissionIds: permissions
        .filter((permission) => permission.method.toUpperCase() === 'GET')
        .map((permission) => permission.id),
    },
    {
      name: 'seller',
      permissionIds: permissions
        .filter(
          (permission) =>
            (permission.path.startsWith('/api/pos') &&
              permission.method.toUpperCase() === 'GET') ||
            (permission.path.startsWith('/api/sale-documents') &&
              ['GET', 'POST', 'PATCH'].includes(permission.method.toUpperCase())),
        )
        .map((permission) => permission.id),
    },
  ];

  for (const seed of roleSeeds) {
    await ensureRole(roleRepo, seed);
  }
}

async function ensureRole(
  roleRepo: Repository<Role>,
  seed: RoleSeed,
): Promise<void> {
  const role = await roleRepo.findOne({
    where: { name: seed.name, isActive: true },
    relations: { permissions: true },
  });

  if (!role) {
    const created = roleRepo.create({
      name: seed.name,
      permissions: seed.permissionIds.map((id) => ({ id })) as Permission[],
    });
    await roleRepo.save(created);
    return;
  }

  const current = (role.permissions ?? [])
    .map((permission) => permission.id)
    .sort((a, b) => a - b);
  const next = [...seed.permissionIds].sort((a, b) => a - b);
  const same =
    current.length === next.length &&
    current.every((value, index) => value === next[index]);

  if (same) return;

  role.permissions = next.map((id) => ({ id })) as Permission[];
  await roleRepo.save(role);
}

void bootstrap();

process.on('SIGTERM', () => {
  void shutdownOtel();
});
