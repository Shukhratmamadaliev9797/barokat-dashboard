import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { QueryRunner, Repository } from 'typeorm';
import {
  FinancialAccountBalanceDto,
  type CurrencyBalanceDto,
} from '../dto/financial-account-balance.dto';
import {
  FINANCIAL_ACCOUNT_OWNER_TYPES,
  FinancialAccount,
  type FinancialAccountOwnerType,
} from '../entities/financial-account.entity';
type CacheStoreLike = {
  get?: (key: string) => unknown;
  set?: (key: string, value: unknown, ttl?: unknown) => unknown;
  del?: (key: string) => unknown;
};
type CacheLike = CacheStoreLike & { store?: CacheStoreLike };
type LedgerBalanceRow = {
  currency: string;
  debit: string | number;
  credit: string | number;
};
@Injectable()
export class FinancialAccountService {
  private readonly balanceTtlSeconds = 30;
  constructor(
    @InjectRepository(FinancialAccount)
    private readonly repo: Repository<FinancialAccount>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: unknown,
  ) {}
  async findOrCreate(
    ownerType: FinancialAccountOwnerType,
    ownerId: number,
    qr?: QueryRunner,
  ): Promise<FinancialAccount> {
    if (!FINANCIAL_ACCOUNT_OWNER_TYPES.includes(ownerType)) {
      throw new BadRequestException('Invalid financial account owner type');
    }
    if (!Number.isInteger(ownerId) || ownerId <= 0) {
      throw new BadRequestException('ownerId must be a positive integer');
    }
    const manager = qr?.manager ?? this.repo.manager;
    const targetRepo = manager.getRepository(FinancialAccount);
    const inserted = await manager.query<Array<{ id: number | string }>>(
      `       INSERT INTO financial_account (owner_type, owner_id, "createdAt", "updatedAt", "isActive")       VALUES ($1, $2, NOW(), NOW(), true)       ON CONFLICT DO NOTHING       RETURNING id       `,
      [ownerType, ownerId],
    );
    const insertedId = Number(inserted[0]?.id);
    if (insertedId > 0) {
      const created = await targetRepo.findOne({
        where: { id: insertedId, isActive: true },
      });
      if (created) return created;
    }
    const existing = await targetRepo.findOne({
      where: { ownerType, ownerId, isActive: true },
      order: { id: 'DESC' },
    });
    if (!existing) {
      throw new BadRequestException('Financial account could not be created');
    }
    return existing;
  }
  async findActiveById(
    id: number,
    qr?: QueryRunner,
  ): Promise<FinancialAccount | null> {
    if (!Number.isInteger(id) || id <= 0) return null;
    const repo = qr?.manager.getRepository(FinancialAccount) ?? this.repo;
    return repo.findOne({ where: { id, isActive: true } });
  }
  async getBalance(accountId: number): Promise<FinancialAccountBalanceDto> {
    if (!Number.isInteger(accountId) || accountId <= 0) {
      throw new BadRequestException('accountId must be a positive integer');
    }
    let rows: LedgerBalanceRow[] = [];
    try {
      rows = await this.repo.manager.query<LedgerBalanceRow[]>(
        `         SELECT           ft.currency,           COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS debit,           COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS credit         FROM financial_transaction ft         WHERE ft."isActive" = true           AND ft.financial_account_id = $1         GROUP BY ft.currency         `,
        [accountId],
      );
    } catch (error) {
      if (!isPgErrorCode(error, '42P01')) {
        throw error;
      }
      rows = [];
    }
    const byCurrency = new Map<string, LedgerBalanceRow>();
    for (const row of rows) {
      byCurrency.set(String(row.currency).toUpperCase(), row);
    }
    const result: FinancialAccountBalanceDto = {
      accountId,
      rows: ['UZS', 'USD', 'CARD'].map((currency) => {
        const row = byCurrency.get(currency);
        const debit = toAmount(row?.debit ?? 0);
        const credit = toAmount(row?.credit ?? 0);
        const item: CurrencyBalanceDto = {
          currency: currency as CurrencyBalanceDto['currency'],
          debit,
          credit,
          balance: round2(debit - credit),
        };
        return item;
      }),
    };
    return result;
  }
  async invalidateBalanceCache(accountId: number): Promise<void> {
    if (!Number.isInteger(accountId) || accountId <= 0) return;
    await this.cacheDel(this.getBalanceCacheKey(accountId));
  }
  private getBalanceCacheKey(accountId: number): string {
    return `fin_balance:${accountId}`;
  }
  private async cacheGet<T>(key: string): Promise<T | null> {
    const cache = this.cacheManager as CacheLike | undefined;
    const getterHost = cache?.get ? cache : cache?.store;
    const getter = getterHost?.get;
    if (!getterHost || !getter) return null;
    try {
      const rawValue: unknown = await Promise.resolve(
        getter.call(getterHost, key),
      );
      return (rawValue as T | undefined) ?? null;
    } catch {
      return null;
    }
  }
  private async cacheSet(
    key: string,
    value: unknown,
    ttlSeconds: number,
  ): Promise<void> {
    const cache = this.cacheManager as CacheLike | undefined;
    const setterHost = cache?.set ? cache : cache?.store;
    const setter = setterHost?.set;
    if (!setterHost || !setter) return;
    try {
      await Promise.resolve(
        setter.call(setterHost, key, value, { ttl: ttlSeconds }),
      );
      return;
    } catch {
      /* Some stores accept a plain numeric TTL. */
    }
    try {
      await Promise.resolve(setter.call(setterHost, key, value, ttlSeconds));
    } catch {
      /* Ignore cache write failures. */
    }
  }
  private async cacheDel(key: string): Promise<void> {
    const cache = this.cacheManager as CacheLike | undefined;
    const deleterHost = cache?.del ? cache : cache?.store;
    const deleter = deleterHost?.del;
    if (!deleterHost || !deleter) return;
    try {
      await Promise.resolve(deleter.call(deleterHost, key));
    } catch {
      /* Ignore cache delete failures. */
    }
  }
}
function isPgErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: string }).code === code
  );
}
function toAmount(value: string | number): number {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 0;
  return round2(numeric);
}
function round2(value: number): number {
  return Number(value.toFixed(2));
}
