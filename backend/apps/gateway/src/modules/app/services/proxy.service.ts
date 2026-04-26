import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { AxiosRequestConfig, AxiosResponse } from 'axios';
import { JwtService } from '@nestjs/jwt';
import { Bulkhead } from '@common/utils';
import type { ProxyTarget } from '../contracts/proxy-target.contract';
import {
  type CachedInternalToken,
  getOrCreateInternalToken,
} from '../helpers/proxy-internal-token.helper';
import {
  buildProxyBaseUrls,
  type ProxyBaseUrls,
} from '../helpers/proxy-target-config.helper';

@Injectable()
export class ProxyService {
  private readonly baseUrls: ProxyBaseUrls;
  private cachedInternalToken?: CachedInternalToken;
  private readonly bulkhead: Bulkhead;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
    private readonly jwt: JwtService,
  ) {
    this.baseUrls = buildProxyBaseUrls(this.config);

    const maxConcurrent = Number(
      this.config.get('BULKHEAD_MAX_CONCURRENT') ?? 50,
    );
    const maxQueue = Number(this.config.get('BULKHEAD_MAX_QUEUE') ?? 200);
    this.bulkhead = new Bulkhead({
      maxConcurrency: maxConcurrent,
      maxQueue,
    });
  }

  async forward(
    target: ProxyTarget,
    path: string,
    config: AxiosRequestConfig,
  ): Promise<AxiosResponse> {
    const baseUrl = this.resolveBaseUrl(target);
    const url = `${baseUrl}${path}`;
    const internalToken = this.getInternalToken();
    return this.bulkhead.run(() =>
      this.http.axiosRef.request({
        url,
        ...config,
        headers: {
          ...(config.headers || {}),
          ...(internalToken ? { 'x-internal-token': internalToken } : {}),
          host: undefined,
        },
        validateStatus: () => true,
      }),
    );
  }

  getTargetBaseUrl(
    target: ProxyTarget,
  ): string {
    return this.resolveBaseUrl(target);
  }

  private resolveBaseUrl(target: ProxyTarget): string {
    return this.baseUrls[target];
  }

  private getInternalToken(): string | undefined {
    const next = getOrCreateInternalToken({
      config: this.config,
      jwt: this.jwt,
      cachedToken: this.cachedInternalToken,
    });
    if (!next) return undefined;
    this.cachedInternalToken = next;
    return next.value;
  }
}
