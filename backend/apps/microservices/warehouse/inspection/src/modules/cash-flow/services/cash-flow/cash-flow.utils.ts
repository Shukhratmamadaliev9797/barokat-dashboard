import { BadRequestException, NotFoundException } from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import { EntityManager, Repository } from 'typeorm';
import { CashFlowQueryDto } from '../../dto/cash-flow-query.dto';
import { CashFlowDocument } from '../../entities/cash-flow-document.entity';
import { CashFlowLine } from '../../entities/cash-flow-line.entity';
import { CashFlowActor, ResolveUsdRateSnapshot } from './cash-flow.types';

export function applyCashFlowListFilters(
  qb: ReturnType<Repository<CashFlowDocument>['createQueryBuilder']>,
  query: CashFlowQueryDto,
): void {
  if (query.status) {
    qb.andWhere('cf.status = :status', { status: query.status });
  }
  if (query.dateFrom) {
    qb.andWhere('cf.documentDate >= :dateFrom', {
      dateFrom: buildStartOfDay(query.dateFrom),
    });
  }
  if (query.dateTo) {
    qb.andWhere('cf.documentDate <= :dateTo', {
      dateTo: buildEndOfDay(query.dateTo),
    });
  }
  if (query.q?.trim()) {
    qb.andWhere(
      `(cf.document_number ILIKE :q OR cf.notes ILIKE :q OR line.action ILIKE :q OR line.note ILIKE :q)`,
      { q: `%${query.q.trim()}%` },
    );
  }
}

export async function findCashFlowWithActiveLines(
  docRepo: Repository<CashFlowDocument>,
  _lineRepo: Repository<CashFlowLine>,
  id: number,
): Promise<CashFlowDocument> {
  const doc = await docRepo.findOne({
    where: { id, isActive: true },
    relations: ['lines'],
  });
  if (!doc) throw new NotFoundException('Kassa hujjati topilmadi');
  doc.lines = (doc.lines ?? [])
    .filter((x) => x.isActive !== false)
    .sort((a, b) => a.id - b.id);
  return doc;
}

export async function buildNextCashFlowDocumentNumber(
  docRepo: Repository<CashFlowDocument>,
  documentDate: Date,
): Promise<string> {
  const year = documentDate.getFullYear();
  const start = new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0));
  const end = new Date(Date.UTC(year, 11, 31, 23, 59, 59, 999));
  const countThisYear = await docRepo
    .createQueryBuilder('cf')
    .where('cf.documentDate >= :start', { start: start.toISOString() })
    .andWhere('cf.documentDate <= :end', { end: end.toISOString() })
    .getCount();
  return `CF-${year}-${String(countThisYear + 1).padStart(4, '0')}`;
}

export const resolveUsdRateSnapshot: ResolveUsdRateSnapshot = async (
  manager: EntityManager,
) => {
  const row = await getCurrentExchangeRate(manager, 'USD', 'UZS');
  const rate = Number(row?.rate ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new BadRequestException('Dollar kursi topilmadi');
  }
  return rate;
};

export function resolveCashFlowActorLabel(actor?: CashFlowActor): string {
  const fullName = [actor?.name, actor?.surname]
    .map((value) => String(value ?? '').trim())
    .filter(Boolean)
    .join(' ');
  if (fullName) return fullName;
  const username = String(actor?.username ?? '').trim();
  if (username) return username;
  const id = String(actor?.id ?? '').trim();
  if (id) return id;
  return 'system';
}

export function resolveCashFlowActorId(actor?: CashFlowActor): number {
  const parsed = Number(actor?.id ?? 0);
  if (Number.isInteger(parsed) && parsed > 0) return parsed;
  return 1;
}

export function mapCurrencyByPaymentMethod(
  paymentMethod: string,
): 'UZS' | 'USD' | 'CARD' {
  if (paymentMethod === 'CASH_USD') return 'USD';
  if (paymentMethod === 'CARD') return 'CARD';
  return 'UZS';
}

export function fixed2(value: number): string {
  return round2(value).toFixed(2);
}

export function fixed4(value: number): string {
  return round4(value).toFixed(4);
}

function buildStartOfDay(ymd: string): Date {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
}

function buildEndOfDay(ymd: string): Date {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 23, 59, 59, 999));
}

function round2(value: number): number {
  return Number(value.toFixed(2));
}

function round4(value: number): number {
  return Number(value.toFixed(4));
}
