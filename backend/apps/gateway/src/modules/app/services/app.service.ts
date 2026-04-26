import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import {
  buildProxyBaseUrls,
  type ProxyBaseUrls,
} from '../helpers/proxy-target-config.helper';
import type { ProxyTarget } from '../contracts/proxy-target.contract';

type RecentProxyError = {
  at: string;
  method: string;
  path: string;
  target: ProxyTarget;
  upstream: string;
  detail: unknown;
};

type ServiceProbeResult = {
  target: ProxyTarget;
  baseUrl: string;
  status: 'up' | 'down';
  checkedPath: string;
  httpStatus: number | null;
  durationMs: number;
  error?: string;
};

type DeployDiagnosticsOptions = {
  service?: string;
  lines?: number;
};

const execFileAsync = promisify(execFile);

@Injectable()
export class AppService {
  private readonly baseUrls: ProxyBaseUrls;
  private readonly recentProxyErrors: RecentProxyError[] = [];
  private readonly maxErrorBufferSize = 100;
  private readonly allowedDockerServices = new Set<string>([
    'gateway',
    'app',
    'main-warehouse',
    'inspection',
    'clients',
    'suppliers',
    'workers',
    'branch',
    'branch-user',
    'branch-movements',
    'branch-inventory',
    'branch-inspection',
    'pos',
    'branch-pos',
    'core-settings',
    'online-shop',
    'online-orders',
  ]);

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {
    this.baseUrls = buildProxyBaseUrls(this.config);
  }

  health() {
    return {
      status: 'ok',
      service: 'gateway',
      timestamp: new Date().toISOString(),
    };
  }

  addProxyError(entry: Omit<RecentProxyError, 'at'>): void {
    this.recentProxyErrors.unshift({
      at: new Date().toISOString(),
      ...entry,
    });
    if (this.recentProxyErrors.length > this.maxErrorBufferSize) {
      this.recentProxyErrors.length = this.maxErrorBufferSize;
    }
  }

  async deployDiagnostics(options?: DeployDiagnosticsOptions) {
    const probeResults = await Promise.all(this.buildProbeTasks());
    const upCount = probeResults.filter((item) => item.status === 'up').length;
    const downCount = probeResults.length - upCount;
    const dockerLogs = await this.readDockerLogs(options);

    return {
      status: downCount === 0 ? 'ok' : 'degraded',
      service: 'gateway',
      timestamp: new Date().toISOString(),
      summary: {
        totalServices: probeResults.length,
        upCount,
        downCount,
      },
      gateway: {
        port: Number(this.config.get('GATEWAY_PORT') ?? 7000),
        nodeEnv: this.config.get('NODE_ENV') ?? null,
        corsOrigin: this.config.get('CORS_ORIGIN') ?? null,
      },
      probes: probeResults,
      recentProxyErrors: this.recentProxyErrors.slice(0, 30),
      dockerLogs,
    };
  }

  private buildProbeTasks(): Array<Promise<ServiceProbeResult>> {
    return (Object.entries(this.baseUrls) as Array<[ProxyTarget, string]>).map(
      ([target, baseUrl]) => this.probeService(target, baseUrl),
    );
  }

  private async probeService(
    target: ProxyTarget,
    baseUrl: string,
  ): Promise<ServiceProbeResult> {
    const candidatePaths = ['/health', '/ready', '/api/health', '/api/ready'];
    const startedAt = Date.now();

    for (const path of candidatePaths) {
      try {
        const response = await firstValueFrom(
          this.http.get(`${baseUrl}${path}`, {
            timeout: 3500,
            validateStatus: () => true,
          }),
        );
        const statusCode = Number(response.status);
        if (statusCode >= 200 && statusCode < 300) {
          return {
            target,
            baseUrl,
            status: 'up',
            checkedPath: path,
            httpStatus: statusCode,
            durationMs: Date.now() - startedAt,
          };
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return {
          target,
          baseUrl,
          status: 'down',
          checkedPath: path,
          httpStatus: null,
          durationMs: Date.now() - startedAt,
          error: message,
        };
      }
    }

    return {
      target,
      baseUrl,
      status: 'down',
      checkedPath: '/health|/ready|/api/health|/api/ready',
      httpStatus: null,
      durationMs: Date.now() - startedAt,
      error: 'no_success_status',
    };
  }

  private async readDockerLogs(options?: DeployDiagnosticsOptions) {
    const requestedService = (options?.service ?? '').trim();
    if (!requestedService) {
      return {
        enabled: false,
        message:
          "Pass ?service=<name>&lines=<n> to include docker logs (example: ?service=gateway&lines=200).",
      };
    }

    if (!this.allowedDockerServices.has(requestedService)) {
      return {
        enabled: false,
        message: `Service '${requestedService}' is not allowed.`,
        allowedServices: Array.from(this.allowedDockerServices),
      };
    }

    const safeLines = Math.min(Math.max(Number(options?.lines ?? 200), 20), 1000);

    try {
      const { stdout, stderr } = await execFileAsync(
        'docker',
        ['compose', 'logs', '--tail', String(safeLines), requestedService],
        {
          timeout: 6000,
          maxBuffer: 1024 * 1024 * 2,
        },
      );

      return {
        enabled: true,
        service: requestedService,
        lines: safeLines,
        stdout: stdout || '',
        stderr: stderr || '',
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return {
        enabled: false,
        service: requestedService,
        lines: safeLines,
        message:
          `Failed to read docker logs from gateway process. ` +
          `Usually this means docker CLI/socket is not available in this container.`,
        error: message,
      };
    }
  }
}
