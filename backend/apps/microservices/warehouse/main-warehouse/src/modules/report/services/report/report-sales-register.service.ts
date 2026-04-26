import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { SalesRegisterQueryDto } from '../../dto/sales-register-query.dto';
import { SalesRegisterResponseDto } from '../../dto/sales-register-response.dto';
import { SalesRegisterCountRow, SalesRegisterRow } from './report.shared';

@Injectable()
export class ReportSalesRegisterService {
  constructor(private readonly dataSource: DataSource) {}

  async getSalesRegister(
    query: SalesRegisterQueryDto,
  ): Promise<SalesRegisterResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 50;
    const offset = (page - 1) * limit;

    const conditions: string[] = [
      'sd."isActive" = true',
      `sd.status = 'confirmed'`,
    ];
    const params: (string | number | Date)[] = [];

    if (query.dateFrom) {
      params.push(new Date(`${query.dateFrom}T00:00:00.000Z`));
      conditions.push(
        `COALESCE(sd.confirmed_at, sd."createdAt") >= $${params.length}`,
      );
    }
    if (query.dateTo) {
      params.push(new Date(`${query.dateTo}T23:59:59.999Z`));
      conditions.push(
        `COALESCE(sd.confirmed_at, sd."createdAt") <= $${params.length}`,
      );
    }
    if (query.branchId) {
      params.push(query.branchId);
      conditions.push(`sd.warehouse_id = $${params.length}`);
    }

    const where = conditions.join(' AND ');

    const [countRow] = await this.dataSource.query<SalesRegisterCountRow[]>(
      `
      SELECT COUNT(*)::text AS total
      FROM sale_document_line sdl
      INNER JOIN sale_document sd ON sd.id = sdl.sale_document_id
      WHERE ${where}
        AND sdl."isActive" = true
      `,
      params,
    );

    params.push(limit);
    const limitIdx = params.length;
    params.push(offset);
    const offsetIdx = params.length;

    const rows = await this.dataSource.query<SalesRegisterRow[]>(
      `
      SELECT
        sdl.id,
        sd.document_number AS "documentNumber",
        COALESCE(NULLIF(TRIM(sdl.title_snapshot), ''), CONCAT('ID:', sdl.book_variant_id::text)) AS "productName",
        sd.status,
        sd.sale_type AS "saleType",
        sd.warehouse_id AS "warehouseId",
        sd.currency,
        COALESCE(sdl.line_total, 0)::numeric(14, 2)::text AS subtotal,
        (COALESCE(sdl.cost_price_fifo, 0)::numeric * COALESCE(sdl.quantity, 0)::numeric)::numeric(14, 2)::text AS "incomingTotal",
        COALESCE(sdl.line_discount, 0)::numeric(14, 2)::text AS "discountTotal",
        '0.00'::text AS "taxTotal",
        COALESCE(sdl.line_total, 0)::numeric(14, 2)::text AS "grandTotal",
        COALESCE(sdl.line_total, 0)::numeric(14, 2)::text AS "saleTotal",
        (
          COALESCE(sdl.line_total, 0)::numeric
          - (COALESCE(sdl.cost_price_fifo, 0)::numeric * COALESCE(sdl.quantity, 0)::numeric)
        )::numeric(14, 2)::text AS "profitTotal",
        sd.paid_total::text AS "paidTotal",
        sd.debt_total::text AS "debtTotal",
        COALESCE(sdl.quantity, 0)::text AS "itemsCount",
        sd.confirmed_at AS "confirmedAt",
        sd."createdAt" AS "createdAt"
      FROM sale_document sd
      INNER JOIN sale_document_line sdl ON sdl.sale_document_id = sd.id
      WHERE ${where}
        AND sdl."isActive" = true
      ORDER BY COALESCE(sd.confirmed_at, sd."createdAt") DESC, sdl.id DESC
      LIMIT $${limitIdx} OFFSET $${offsetIdx}
      `,
      params,
    );

    return {
      report: 'sales-register',
      implemented: true,
      message:
        'Branch-aware sale register based on confirmed sale_document_line rows.',
      dateFrom: query.dateFrom ?? null,
      dateTo: query.dateTo ?? null,
      page,
      limit,
      total: Number(countRow?.total ?? 0),
      branchId: query.branchId ?? null,
      rows: rows.map((row) => ({
        id: Number(row.id),
        documentNumber: row.documentNumber,
        productName: row.productName ? String(row.productName).trim() : null,
        status: row.status,
        saleType: row.saleType,
        branchId: row.warehouseId != null ? Number(row.warehouseId) : null,
        currency: row.currency,
        subtotal: row.subtotal,
        incomingTotal: row.incomingTotal ?? '0.00',
        discountTotal: row.discountTotal,
        taxTotal: row.taxTotal,
        grandTotal: row.grandTotal,
        saleTotal: row.saleTotal ?? row.grandTotal,
        profitTotal: row.profitTotal ?? '0.00',
        paidTotal: row.paidTotal,
        debtTotal: row.debtTotal,
        itemsCount: Number(row.itemsCount ?? 0),
        confirmedAt: row.confirmedAt ? new Date(row.confirmedAt) : null,
        createdAt: new Date(row.createdAt),
      })),
    };
  }
}
