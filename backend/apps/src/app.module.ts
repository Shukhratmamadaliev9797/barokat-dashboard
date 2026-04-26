import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClsModule } from 'nestjs-cls';
import { join } from 'path';

import { AppController } from './modules/app/app.controller';
import { AppService } from './modules/app/services/app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';

import { ClsUserInterceptor } from '@common/interceptors/cls-user.interceptor';
import { AuditSubscriber } from '@common/subscribers/audit.subscriber';
import { CommonCacheModule } from '@common/modules/cache/common-cache.module';
import { AccessControlCoreModule, JwtAccessGuard } from '@access-control/index';
import { AccessControlModule } from './modules/access-control/access-control.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { validateEnv } from '@common/config/env.validation';
import { CommonLoggingModule } from '@common/modules/logging/common-logging.module';
import { PolicyModule } from '@policy/policy.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),

    ClsModule.forRoot({
      global: true,
      middleware: { mount: true }, // attaches a store to each incoming request
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const replicaHosts = ((config.get<string>('DB_REPLICA_HOSTS') ?? ''))
          .split(',')
          .map((value) => value.trim())
          .filter(Boolean);

        const baseConfig = {
          type: 'postgres' as const,
          host: (config.get('DB_HOST') as string) ?? '',
          port: Number(config.get('DB_PORT') ?? 5432),
          username: (config.get('DB_USER') as string) ?? '',
          password: (config.get('DB_PASSWORD') as string) ?? '',
          database: (config.get('DB') as string) ?? '',
        };

        const replication =
          replicaHosts.length > 0
            ? {
                replication: {
                  master: baseConfig,
                  slaves: replicaHosts.map((host) => ({
                    host,
                    port: Number(config.get('DB_REPLICA_PORT') ?? 5432),
                    username:
                      (config.get<string>('DB_REPLICA_USER') ??
                        baseConfig.username),
                    password:
                      (config.get<string>('DB_REPLICA_PASSWORD') ??
                        baseConfig.password),
                    database:
                      (config.get<string>('DB_REPLICA_DB') ??
                        baseConfig.database),
                  })),
                },
              }
            : {};

        const isProd = (config.get<string>('NODE_ENV') ?? 'development') === 'production';
        const migrations = isProd
          ? [join(process.cwd(), 'dist/migrations/*.js')]
          : [];

        return {
          ...baseConfig,
          ...replication,
          autoLoadEntities: true,
          synchronize: false,
          migrationsRun: isProd,
          migrations,
          extra: {
            statement_timeout: Number(
              config.get('DB_STATEMENT_TIMEOUT_MS') ?? 5000,
            ),
          },
          maxQueryExecutionTime: Number(
            config.get('DB_STATEMENT_TIMEOUT_MS') ?? 5000,
          ),
          logging: true,
        };
      },
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: Math.ceil(Number(process.env.RATE_LIMIT_TTL_MS ?? 60000) / 1000),
          limit: Number(process.env.RATE_LIMIT_LIMIT ?? 120),
        },
      ],
    }),
    CommonLoggingModule,
    CommonCacheModule,
    PolicyModule,
    UserModule,
    AuthModule,
    AccessControlCoreModule,
    AccessControlModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_GUARD, useClass: JwtAccessGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_INTERCEPTOR, useClass: ClsUserInterceptor },
    AuditSubscriber,
  ],
})
export class AppModule {}
