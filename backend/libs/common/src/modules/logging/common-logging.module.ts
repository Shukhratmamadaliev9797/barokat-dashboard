import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';

function isTrue(value: string | undefined, fallback = false): boolean {
  if (!value) return fallback;
  return ['1', 'true', 'yes', 'on'].includes(value.trim().toLowerCase());
}

function compactReqSerializer(req: Record<string, unknown>) {
  return {
    id: req.id,
    method: req.method,
    url: req.url,
    query: req.query,
    params: req.params,
    remoteAddress: req.remoteAddress,
    remotePort: req.remotePort,
  };
}

function compactResSerializer(res: Record<string, unknown>) {
  return {
    statusCode: res.statusCode,
  };
}

@Module({
  imports: [
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const level = config.get<string>('LOG_LEVEL') ?? 'info';
        const pretty =
          (config.get<string>('LOG_PRETTY') ?? 'false').toLowerCase() === 'true';
        const enableRequestAutoLogging = isTrue(
          config.get<string>('LOG_HTTP_AUTO'),
          true,
        );
        return {
          pinoHttp: {
            level,
            genReqId: (req) => {
              const raw = req.headers['x-request-id'];
              if (Array.isArray(raw)) return raw[0] ?? randomUUID();
              if (typeof raw === 'string' && raw.trim()) return raw;
              return randomUUID();
            },
            customProps: (req) => ({
              requestId: req.id,
            }),
            autoLogging: enableRequestAutoLogging
              ? {
                  ignore: (req) => {
                    const url = req.url ?? '';
                    return (
                      req.method === 'OPTIONS' ||
                      url.startsWith('/api/health') ||
                      url.startsWith('/api/ready') ||
                      url.startsWith('/health') ||
                      url.startsWith('/ready')
                    );
                  },
                }
              : false,
            serializers: {
              req: compactReqSerializer,
              res: compactResSerializer,
            },
            redact: {
              paths: [
                'req.headers.authorization',
                'req.headers.cookie',
                'req.headers["x-api-key"]',
                'req.headers["x-internal-token"]',
                'res.headers["set-cookie"]',
              ],
              remove: true,
            },
            transport: pretty
              ? {
                  target: 'pino-pretty',
                  options: { colorize: true, translateTime: 'SYS:standard' },
                }
              : undefined,
          },
        };
      },
    }),
  ],
})
export class CommonLoggingModule {}
