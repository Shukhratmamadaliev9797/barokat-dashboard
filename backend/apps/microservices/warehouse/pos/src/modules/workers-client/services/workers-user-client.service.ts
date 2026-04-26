import { HttpService } from '@nestjs/axios';
import {
  BadGatewayException,
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

type WorkersUserRow = {
  id: number | string;
  username: string;
};

type WorkersUserPage = {
  results?: WorkersUserRow[];
};

@Injectable()
export class WorkersUserClientService {
  private readonly workersBaseUrl: string;
  private cachedInternalToken?: { value: string; expiresAt: number };

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    private readonly http: HttpService,
    private readonly config: ConfigService,
    private readonly jwt: JwtService,
  ) {
    this.workersBaseUrl =
      this.config.get<string>('WORKERS_SERVICE_URL') ?? 'http://localhost:6006';
  }

  async listActiveUsers(
    limit = 200,
    branchId?: number,
  ): Promise<Array<{ id: number; username: string }>> {
    const take = Math.min(200, Math.max(1, limit));
    const payload = await this.request<WorkersUserPage>({
      method: 'GET',
      path: '/api/users',
      params: {
        page: 1,
        take,
        ...(branchId ? { branchId } : {}),
      },
    });
    const rows = Array.isArray(payload?.results) ? payload.results : [];
    return rows
      .map((row) => ({
        id: Number(row.id),
        username: String(row.username ?? '').trim(),
      }))
      .filter(
        (row) =>
          Number.isInteger(row.id) && row.id > 0 && row.username.length > 0,
      );
  }

  async findActiveUserById(
    id: number,
  ): Promise<{ id: number; username: string } | null> {
    try {
      const payload = await this.request<WorkersUserRow | null>({
        method: 'GET',
        path: `/api/users/${id}`,
      });
      if (!payload) return null;
      return this.normalizeRows([payload])[0] ?? null;
    } catch (error) {
      if (!this.shouldFallbackToLocalUsers(error)) throw error;
      const rows = await this.dataSource.manager.query<
        Array<{ id: number | string; username: string }>
      >(
        `
        SELECT id, username
        FROM "user"
        WHERE id = $1
          AND "isActive" = true
          AND employment_status = 'active'
        LIMIT 1
        `,
        [id],
      );
      return this.normalizeRows(rows)[0] ?? null;
    }
  }

  async ensureActiveUserExists(id: number): Promise<void> {
    const user = await this.findActiveUserById(id);
    if (!user) {
      throw new BadRequestException('Hodim (user) topilmadi');
    }
  }

  private async request<T>(params: {
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    path: string;
    params?: Record<string, unknown>;
  }): Promise<T> {
    const internalToken = this.getInternalToken();
    const response = await this.http.axiosRef.request<T>({
      method: params.method,
      url: `${this.workersBaseUrl}${params.path}`,
      params: params.params,
      headers: {
        ...(internalToken ? { 'x-internal-token': internalToken } : {}),
      },
      validateStatus: () => true,
    });

    if (response.status >= 200 && response.status < 300) {
      return response.data;
    }
    throw new BadGatewayException(
      `Workers service request failed (${response.status}) for ${params.path}`,
    );
  }

  private getInternalToken(): string | undefined {
    const secret = this.config.get<string>('INTERNAL_SERVICE_SECRET', {
      infer: true,
    });
    if (!secret) return undefined;

    const now = Date.now();
    if (this.cachedInternalToken && this.cachedInternalToken.expiresAt > now) {
      return this.cachedInternalToken.value;
    }

    const issuer = this.config.get<string>('INTERNAL_SERVICE_ISSUER', {
      infer: true,
    });
    const audience = this.config.get<string>('INTERNAL_SERVICE_AUDIENCE', {
      infer: true,
    });
    const expiresIn = 60;
    const token = this.jwt.sign(
      { sub: 'pos', svc: 'pos' },
      { secret, issuer, audience, expiresIn },
    );
    this.cachedInternalToken = {
      value: token,
      expiresAt: now + expiresIn * 1000 - 5000,
    };
    return token;
  }

  private normalizeRows(
    rows: Array<{ id: number | string; username: string }>,
  ): Array<{ id: number; username: string }> {
    return rows
      .map((row) => ({
        id: Number(row.id),
        username: String(row.username ?? '').trim(),
      }))
      .filter(
        (row) =>
          Number.isInteger(row.id) && row.id > 0 && row.username.length > 0,
      );
  }

  private shouldFallbackToLocalUsers(error: unknown): boolean {
    if (!(error instanceof BadGatewayException)) return false;
    const message = String(error.message ?? '');
    return message.includes('(401)') || message.includes('(403)');
  }
}
