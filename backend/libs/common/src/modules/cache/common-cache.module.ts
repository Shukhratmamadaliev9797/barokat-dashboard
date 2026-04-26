import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import type { CacheModuleOptions } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const ttl = Number(config.get('CACHE_TTL_MS') ?? 30000);
        const max = Number(config.get('CACHE_MAX_ITEMS') ?? 500);
        const url = config.get<string>('REDIS_URL') ?? '';
        const host = config.get<string>('REDIS_HOST') ?? '';
        const port = config.get<string>('REDIS_PORT') ?? '';
        const password = config.get<string>('REDIS_PASSWORD') ?? '';

        if (!url && !host) {
          return { ttl, max };
        }

        const store = await loadRedisStore();
        if (!store) {
          return { ttl };
        }

        if (url) {
          return {
            store: store as CacheModuleOptions['store'],
            url,
            ttl,
          };
        }

        const portValue = port ? Number(port) : 6379;
        return {
          store: store as CacheModuleOptions['store'],
          host,
          port: portValue,
          password: password || undefined,
          ttl,
        };
      },
    }),
  ],
})
export class CommonCacheModule {}

async function loadRedisStore(): Promise<unknown> {
  const moduleValue = (await import('cache-manager-redis-store')) as unknown;
  if (!moduleValue || typeof moduleValue !== 'object') return undefined;
  const typed = moduleValue as Record<string, unknown>;
  return typed['redisStore'] ?? typed['default'];
}
