import { All, Controller, Get, Param, Query, Req, Res } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { Request, Response } from 'express';
import { AppService } from './services/app.service';
import { ProxyService } from './services/proxy.service';
import { resolveForwardPath, resolveProxyTarget } from './helpers/app-proxy-routing.helper';
import {
  normalizeProxyPath,
  sanitizeHeaders,
  shouldForwardCookiesToUpstream,
  shouldForwardRawRequest,
  stripApiPrefix,
} from './helpers/app-proxy-request.helper';
import { describeProxyError, toHeaderRecord } from './helpers/app-proxy-response.helper';

type RequestWithActor = Request & {
  user?: { id?: number; username?: string };
};

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly proxy: ProxyService,
    private readonly http: HttpService,
  ) {}

  @Get('health')
  health() {
    return this.appService.health();
  }

  @Get('ready')
  readiness() {
    return {
      status: 'ready',
      service: 'gateway',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('deploy-diagnostics')
  async deployDiagnostics(
    @Query('service') service?: string,
    @Query('lines') lines?: string,
  ) {
    const parsedLines = Number(lines);
    return this.appService.deployDiagnostics({
      service,
      lines: Number.isFinite(parsedLines) ? parsedLines : undefined,
    });
  }

  @Get('image-proxy/barakot/:file')
  async proxyBarakotImage(
    @Param('file') rawFile: string,
    @Res() res: Response,
  ) {
    const file = sanitizeImageFileName(rawFile);
    if (!file) {
      return res.status(400).json({
        statusCode: 400,
        message: 'Invalid image file name',
      });
    }

    const encodedFile = encodeURIComponent(file);
    const upstreamUrl = `http://89.232.184.22:60302/img/Barakot/${encodedFile}`;

    let response;
    try {
      response = await firstValueFrom(
        this.http.get(upstreamUrl, {
          responseType: 'stream',
          timeout: 15000,
          validateStatus: () => true,
        }),
      );
    } catch {
      return res.status(504).json({
        statusCode: 504,
        message: 'Image upstream timeout',
        upstream: 'http://89.232.184.22:60302/img/Barakot/',
      });
    }

    if (response.status >= 400) {
      return res.status(response.status).json({
        statusCode: response.status,
        message: 'Image not available upstream',
      });
    }

    const headers = toHeaderRecord(response.headers);
    if (headers['content-type']) {
      res.setHeader('content-type', headers['content-type']);
    }
    if (headers['content-length']) {
      res.setHeader('content-length', headers['content-length']);
    }
    res.setHeader('cache-control', 'public, max-age=3600');
    (response.data as { pipe: (target: Response) => void }).pipe(res);
    return;
  }

  @All('*')
  async proxyAll(@Req() req: RequestWithActor, @Res() res: Response) {
    const originalUrl = req.originalUrl || req.url || '';
    const normalizedPath = normalizeProxyPath(originalUrl);
    const strippedPath = stripApiPrefix(normalizedPath);
    const target = resolveProxyTarget(strippedPath);
    const path = resolveForwardPath(target, normalizedPath, strippedPath);
    const body: unknown = shouldForwardRawRequest(req) ? req : req.body;
    const shouldExpectBinary = strippedPath.startsWith('/uploads/');
    const includeCookies = shouldForwardCookiesToUpstream(strippedPath);

    const actorUserId =
      typeof req.user?.id === 'number' && Number.isInteger(req.user.id)
        ? req.user.id
        : null;
    const actorUsername =
      typeof req.user?.username === 'string' && req.user.username.trim()
        ? req.user.username.trim()
        : null;

    const forwardConfig = {
      method: req.method,
      params: req.query,
      data: body,
      headers: {
        ...sanitizeHeaders(req.headers, includeCookies),
        ...(actorUserId ? { 'x-actor-user-id': String(actorUserId) } : {}),
        ...(actorUsername ? { 'x-actor-username': actorUsername } : {}),
      },
      responseType: shouldExpectBinary ? 'stream' : undefined,
    } as const;

    let response;
    try {
      response = await this.proxy.forward(target, path, forwardConfig);
    } catch (error) {
      const detail = describeProxyError(error);
      this.appService.addProxyError({
        method: req.method,
        path: req.originalUrl || req.url || '',
        target,
        upstream: this.proxy.getTargetBaseUrl(target),
        detail,
      });
      return res.status(503).json({
        statusCode: 503,
        message: 'Upstream service unavailable',
        error: 'ServiceUnavailable',
        path: req.originalUrl || req.url || '',
        target,
        upstream: this.proxy.getTargetBaseUrl(target),
        detail,
      });
    }

    const shouldFallbackToMainWarehouse =
      response.status === 404 &&
      target === 'inspection' &&
      isInspectionInventoryPath(strippedPath);

    if (shouldFallbackToMainWarehouse) {
      try {
        response = await this.proxy.forward('mainWarehouse', path, forwardConfig);
      } catch {
        // Keep original 404 response from inspection when fallback target is unavailable.
      }
    }

    if (response.status >= 500) {
      this.appService.addProxyError({
        method: req.method,
        path: req.originalUrl || req.url || '',
        target,
        upstream: this.proxy.getTargetBaseUrl(target),
        detail: {
          upstreamStatus: response.status,
          upstreamBody:
            typeof response.data === 'string'
              ? response.data.slice(0, 300)
              : response.data,
        },
      });
    }

    res.status(response.status);
    for (const [key, value] of Object.entries(toHeaderRecord(response.headers))) {
      if (key.toLowerCase() === 'transfer-encoding') continue;
      if (value !== undefined) res.setHeader(key, value);
    }
    if (
      shouldExpectBinary &&
      response.data &&
      typeof (response.data as { pipe?: unknown }).pipe === 'function'
    ) {
      (response.data as { pipe: (target: Response) => void }).pipe(res);
      return;
    }
    res.send(response.data);
  }
}

function sanitizeImageFileName(raw: string): string | null {
  const decoded = decodeURIComponent(raw || '').trim();
  if (!decoded) return null;
  if (decoded.includes('/') || decoded.includes('\\')) return null;
  if (decoded.includes('..')) return null;
  return decoded;
}

function isInspectionInventoryPath(path: string): boolean {
  return (
    path === '/stock-lots' ||
    path.startsWith('/stock-lots/') ||
    path === '/inventory-batches' ||
    path.startsWith('/inventory-batches/')
  );
}
