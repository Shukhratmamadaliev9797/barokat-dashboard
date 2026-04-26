import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { AppController } from './app.controller';
import { AppService } from './services/app.service';
import { ProxyService } from './services/proxy.service';
import { CommonCacheModule } from '@common/modules/cache/common-cache.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { validateEnv } from '@common/config/env.validation';
import { CommonLoggingModule } from '@common/modules/logging/common-logging.module';
import { JwtModule } from '@nestjs/jwt';
import { GatewayJwtGuard } from './helpers/gateway-jwt.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    HttpModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') || 'changeme',
      }),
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
  ],
  controllers: [AppController],
  providers: [
    AppService,
    ProxyService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: GatewayJwtGuard },
  ],
})
export class AppModule {}
