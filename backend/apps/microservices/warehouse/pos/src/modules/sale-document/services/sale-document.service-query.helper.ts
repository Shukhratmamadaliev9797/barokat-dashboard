import { NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { SaleDocumentQueryDto } from '../dto/sale-document-query.dto';
import { SaleDocumentLine } from '../entities/sale-document-line.entity';
import { SaleDocument } from '../entities/sale-document.entity';
import { normalizeSaleDocumentDateRange } from '../helpers/sale-document-draft.helper';

export async function findAllSaleDocuments(params: {
  repo: Repository<SaleDocument>;
  query: SaleDocumentQueryDto;
}): Promise<{
  count: number;
  results: SaleDocument[];
  lineCounts: Map<number, number>;
  totalPages: number;
  page: number;
  limit: number;
}> {
  const { repo, query } = params;
  const page = Math.max(1, Number(query.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
  const qb = repo.createQueryBuilder('sd').where('sd."isActive" = true');
  if (query.status) qb.andWhere('sd.status = :status', { status: query.status });
  if (query.saleType) qb.andWhere('sd.sale_type = :saleType', { saleType: query.saleType });
  if (query.partyType) qb.andWhere('sd.party_type = :partyType', { partyType: query.partyType });
  const [fromDate, toDate] = normalizeSaleDocumentDateRange(query.dateFrom, query.dateTo);
  if (fromDate) qb.andWhere('sd."createdAt" >= :fromDate', { fromDate: fromDate.toISOString() });
  if (toDate) qb.andWhere('sd."createdAt" <= :toDate', { toDate: toDate.toISOString() });
  qb.orderBy('sd."createdAt"', 'DESC').addOrderBy('sd.id', 'DESC').skip((page - 1) * limit).take(limit);
  const [results, count] = await qb.getManyAndCount();

  const lineCounts = new Map<number, number>();
  const ids = results.map((item) => item.id);
  if (ids.length > 0) {
    const placeholders = ids.map((_, i) => `$${i + 1}`).join(', ');
    const rows = await repo.manager.query<Array<{ saleDocumentId: string; cnt: string }>>(
      `
      SELECT sale_document_id AS "saleDocumentId", COUNT(*)::text AS cnt
      FROM sale_document_line
      WHERE "isActive" = true
        AND sale_document_id IN (${placeholders})
      GROUP BY sale_document_id
      `,
      ids,
    );
    for (const row of rows) lineCounts.set(Number(row.saleDocumentId), Number(row.cnt));
  }

  return {
    count,
    results,
    lineCounts,
    totalPages: Math.ceil(count / limit) || 1,
    page,
    limit,
  };
}

export async function findOneSaleDocument(params: {
  repo: Repository<SaleDocument>;
  id: number;
}): Promise<SaleDocument> {
  const { repo, id } = params;
  const doc = await repo.findOne({
    where: { id, isActive: true },
    relations: ['lines', 'payments'],
  });
  if (!doc) throw new NotFoundException('Savdo hujjati topilmadi');
  doc.lines = (doc.lines ?? []).filter((x) => x.isActive !== false).sort((a, b) => a.id - b.id);
  doc.payments = (doc.payments ?? []).filter((x) => x.isActive !== false).sort((a, b) => a.id - b.id);
  return doc;
}
