import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaleDocumentQueryDto } from '../dto/sale-document-query.dto';
import { SaleDocument } from '../entities/sale-document.entity';
import { normalizeSaleDocumentDateRange } from '../helpers/sale-document-draft.helper';

@Injectable()
export class SaleDocumentQueryService {
  constructor(
    @InjectRepository(SaleDocument)
    private readonly repo: Repository<SaleDocument>,
  ) {}

  async findAll(
    query: SaleDocumentQueryDto,
    warehouseId?: number,
  ): Promise<{
    count: number;
    results: SaleDocument[];
    lineCounts: Map<number, number>;
    totalPages: number;
    page: number;
    limit: number;
  }> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
    const qb = this.repo.createQueryBuilder('sd').where('sd."isActive" = true');

    if (warehouseId != null) {
      qb.andWhere('sd.warehouse_id = :warehouseId', { warehouseId });
    }
    if (query.status) qb.andWhere('sd.status = :status', { status: query.status });
    if (query.saleType) qb.andWhere('sd.sale_type = :saleType', { saleType: query.saleType });
    if (query.partyType) qb.andWhere('sd.party_type = :partyType', { partyType: query.partyType });

    const [fromDate, toDate] = normalizeSaleDocumentDateRange(query.dateFrom, query.dateTo);
    if (fromDate) qb.andWhere('sd."createdAt" >= :fromDate', { fromDate: fromDate.toISOString() });
    if (toDate) qb.andWhere('sd."createdAt" <= :toDate', { toDate: toDate.toISOString() });

    qb.orderBy('sd."createdAt"', 'DESC')
      .addOrderBy('sd.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [results, count] = await qb.getManyAndCount();
    const lineCounts = new Map<number, number>();
    const ids = results.map((item) => item.id);
    if (ids.length > 0) {
      const placeholders = ids.map((_, i) => `$${i + 1}`).join(', ');
      const rows = await this.repo.manager.query<Array<{ saleDocumentId: string; cnt: string }>>(
        `SELECT sale_document_id AS "saleDocumentId", COUNT(*)::text AS cnt
         FROM branch_sale_document_line
         WHERE "isActive" = true AND sale_document_id IN (${placeholders})
         GROUP BY sale_document_id`,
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

  async findOne(id: number, warehouseId?: number): Promise<SaleDocument> {
    const where: { id: number; isActive: boolean; warehouseId?: number } = { id, isActive: true };
    if (warehouseId != null) where.warehouseId = warehouseId;

    const doc = await this.repo.findOne({ where, relations: ['lines', 'payments'] });
    if (!doc) throw new NotFoundException('Savdo hujjati topilmadi');

    doc.lines = (doc.lines ?? []).filter((x) => x.isActive !== false).sort((a, b) => a.id - b.id);
    doc.payments = (doc.payments ?? []).filter((x) => x.isActive !== false).sort((a, b) => a.id - b.id);
    return doc;
  }
}
