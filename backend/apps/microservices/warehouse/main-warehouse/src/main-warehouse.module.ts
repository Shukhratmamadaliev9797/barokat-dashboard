import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ClsModule } from 'nestjs-cls';
import { join } from 'path';
import {
  AccessControlCoreModule,
  JwtAccessGuard,
  JwtStrategy,
} from '@access-control/index';
import { AuditSubscriber } from '@common/subscribers/audit.subscriber';
import { ClsUserInterceptor } from '@common/interceptors/cls-user.interceptor';
import { ActivityLogInterceptor } from '@common/interceptors/activity-log.interceptor';
import { User } from '@common/entities/user.entity';
import { CommonCacheModule } from '@common/modules/cache/common-cache.module';
import { validateEnv } from '@common/config/env.validation';
import { CommonLoggingModule } from '@common/modules/logging/common-logging.module';
import { CommonActivityLogModule } from '@common/modules/activity-log/common-activity-log.module';
import { PolicyModule } from '@policy/policy.module';
import { MainWarehouseController } from './main-warehouse.controller';
import { AuthorModule } from './modules/author/author.module';
import { BookModule } from './modules/book/book.module';
import { BookVariantModule } from './modules/book-variant/book-variant.module';
import { BookCollectionModule } from './modules/book-collection/book-collection.module';
import { CategoryModule } from './modules/category/category.module';
import { FinancialAccountModule } from './modules/financial-account/financial-account.module';
import { FinancialTransactionModule } from './modules/financial-transaction/financial-transaction.module';
import { LanguageModule } from './modules/language/language.module';
import { PublisherModule } from './modules/publisher/publisher.module';
import { ReportModule } from './modules/report/report.module';
import { StockLotModule } from './modules/stock-lot/stock-lot.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    ClsModule.forRoot({
      global: true,
      middleware: { mount: true },
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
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

        const isProd =
          (config.get<string>('NODE_ENV') ?? 'development') === 'production';
        const migrations = isProd
          ? [join(process.cwd(), 'dist/migrations/*.js')]
          : [];

        return {
          ...baseConfig,
          ...replication,
          autoLoadEntities: true,
          synchronize: false,
          migrationsRun: false,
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
    TypeOrmModule.forFeature([User]),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: Math.ceil(Number(process.env.RATE_LIMIT_TTL_MS ?? 60000) / 1000),
          limit: Number(process.env.RATE_LIMIT_LIMIT ?? 120),
        },
      ],
    }),
    CommonLoggingModule,
    CommonActivityLogModule,
    CommonCacheModule,
    PolicyModule,
    AccessControlCoreModule,
    AuthorModule,
    PublisherModule,
    CategoryModule,
    LanguageModule,
    FinancialAccountModule,
    FinancialTransactionModule,
    ReportModule,
    StockLotModule,
    BookModule,
    BookVariantModule,
    BookCollectionModule,
  ],
  controllers: [MainWarehouseController],
  providers: [
    JwtStrategy,
    { provide: APP_GUARD, useClass: JwtAccessGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_INTERCEPTOR, useClass: ClsUserInterceptor },
    { provide: APP_INTERCEPTOR, useClass: ActivityLogInterceptor },
    AuditSubscriber,
  ],
})
export class MainWarehouseModule {}
