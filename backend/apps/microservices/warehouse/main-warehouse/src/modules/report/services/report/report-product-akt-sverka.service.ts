import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ProductAktSverkaQueryDto } from '../../dto/product-akt-sverka-query.dto';
import { ProductAktSverkaResponseDto } from '../../dto/product-akt-sverka-response.dto';
import {
  BalanceRow,
  fixed3,
  normalizeDateRange,
  ProductAktSverkaRow,
} from './report.shared';

@Injectable()
export class ReportProductAktSverkaService {
  constructor(private readonly dataSource: DataSource) {}

  async getProductAktSverka(
    query: ProductAktSverkaQueryDto,
  ): Promise<ProductAktSverkaResponseDto> {
    const [fromDate, toDate] = normalizeDateRange(query.dateFrom, query.dateTo);
    const baseConditions: string[] = [
      'sm."isActive" = true',
      'sm.book_variant_id = $1',
    ];
    const baseParams: Array<number | Date> = [query.bookVariantId];

    if (query.warehouseId) {
      baseParams.push(query.warehouseId);
      baseConditions.push(`sm.warehouse_id = $${baseParams.length}`);
    }

    const periodConditions = [...baseConditions];
    const periodParams = [...baseParams];
    if (fromDate) {
      periodParams.push(fromDate);
      periodConditions.push(`sm.moved_at >= $${periodParams.length}`);
    }
    if (toDate) {
      periodParams.push(toDate);
      periodConditions.push(`sm.moved_at <= $${periodParams.length}`);
    }

    const openingConditions = [...baseConditions];
    const openingParams = [...baseParams];
    if (fromDate) {
      openingParams.push(fromDate);
      openingConditions.push(`sm.moved_at < $${openingParams.length}`);
    } else {
      openingConditions.push('1 = 0');
    }

    const [openingRow] = await this.dataSource.query<
      Array<{ balance: string | number }>
    >(
      `
      SELECT COALESCE(
               SUM(
                 CASE WHEN sm.direction = 'IN' THEN sm.quantity ELSE -sm.quantity END
               ),
               0
             ) AS balance
      FROM stock_movement sm
      WHERE ${openingConditions.join(' AND ')}`,
      openingParams,
    );

    const [periodRow] = await this.dataSource.query<BalanceRow[]>(
      `
      SELECT
        COALESCE(SUM(CASE WHEN sm.direction = 'IN' THEN sm.quantity ELSE 0 END), 0) AS "periodIn",
        COALESCE(SUM(CASE WHEN sm.direction = 'OUT' THEN sm.quantity ELSE 0 END), 0) AS "periodOut",
        COALESCE(
          SUM(
            CASE WHEN sm.direction = 'IN' THEN sm.quantity ELSE -sm.quantity END
          ),
          0
        ) AS balance
      FROM stock_movement sm
      WHERE ${periodConditions.join(' AND ')}`,
      periodParams,
    );

    const rows = await this.dataSource.query<ProductAktSverkaRow[]>(
      `
      SELECT
        sm.moved_at AS "movedAt",
        CASE
          WHEN sm.source_type = 'purchase_receipt' THEN CONCAT('TOVAR KIRIMI #', COALESCE(pr.document_number, sm.source_id::text))
          WHEN sm.source_type = 'sale' THEN CONCAT('MAHSULOTLAR SAVDOSI #', COALESCE(sd.document_number, sm.source_id::text))
          WHEN sm.source_type = 'supplier_return' THEN CONCAT('TAMINOTCHIGA QAYTARISH #', COALESCE(sr.document_number, sm.source_id::text))
          WHEN sm.source_type = 'inventory_document' THEN CONCAT('INVENTARIZATSIYA #', COALESCE(inv.document_number, sm.source_id::text))
          WHEN sm.source_type = 'sale_return' THEN CONCAT('SAVDO QAYTARUVI #', COALESCE(srd.document_number, sm.source_id::text))
          WHEN sm.source_type = 'branch_replenishment' THEN CONCAT('FILLIALGA JO''NATMA #', sm.source_id::text)
          ELSE CONCAT(UPPER(sm.source_type), ' #', sm.source_id::text)
        END AS operation,
        sm.lot_number AS "lotNumber",
        COALESCE(
          NULLIF(TRIM(COALESCE(supp_pr.name, '')), ''),
          NULLIF(TRIM(COALESCE(supp_sr.name, '')), ''),
          CASE
            WHEN sd.party_type = 'customer'
              THEN NULLIF(TRIM(COALESCE(c_sd.name, '') || ' ' || COALESCE(c_sd.surname, '')), '')
            WHEN sd.party_type = 'supplier'
              THEN NULLIF(TRIM(COALESCE(s_sd.name, '')), '')
            ELSE NULL
          END,
          CASE
            WHEN sd_link.party_type = 'customer'
              THEN NULLIF(TRIM(COALESCE(c_link.name, '') || ' ' || COALESCE(c_link.surname, '')), '')
            WHEN sd_link.party_type = 'supplier'
              THEN NULLIF(TRIM(COALESCE(s_link.name, '')), '')
            ELSE NULL
          END,
          CASE
            WHEN sm.counterparty_type = 'branch'
              THEN CONCAT('Fillial #', COALESCE(sm.counterparty_id::text, '?'))
            ELSE NULL
          END
        ) AS counterparty,
        CASE WHEN sm.direction = 'IN' THEN sm.quantity ELSE 0 END AS "qtyIn",
        CASE WHEN sm.direction = 'OUT' THEN sm.quantity ELSE 0 END AS "qtyOut",
        sm.source_type AS "sourceType",
        sm.source_id AS "sourceId"
      FROM stock_movement sm
      LEFT JOIN purchase_receipt pr
        ON sm.source_type = 'purchase_receipt'
       AND pr.id = sm.source_id
      LEFT JOIN supplier supp_pr
        ON supp_pr.id = pr.supplier_id
      LEFT JOIN sale_document sd
        ON sm.source_type = 'sale'
       AND sd.id = sm.source_id
      LEFT JOIN client c_sd
        ON sd.party_type = 'customer'
       AND c_sd.id = sd.party_id
      LEFT JOIN supplier s_sd
        ON sd.party_type = 'supplier'
       AND s_sd.id = sd.party_id
      LEFT JOIN supplier_return sr
        ON sm.source_type = 'supplier_return'
       AND sr.id = sm.source_id
      LEFT JOIN supplier supp_sr
        ON supp_sr.id = sr.supplier_id
      LEFT JOIN inventory_document inv
        ON sm.source_type = 'inventory_document'
       AND inv.id = sm.source_id
      LEFT JOIN sale_return_document srd
        ON sm.source_type = 'sale_return'
       AND srd.id = sm.source_id
      LEFT JOIN sale_document sd_link
        ON sd_link.id = srd.sale_document_id
      LEFT JOIN client c_link
        ON sd_link.party_type = 'customer'
       AND c_link.id = sd_link.party_id
      LEFT JOIN supplier s_link
        ON sd_link.party_type = 'supplier'
       AND s_link.id = sd_link.party_id
      WHERE ${periodConditions.join(' AND ')}
      ORDER BY sm.moved_at ASC, sm.id ASC`,
      periodParams,
    );

    const openingBalance = Number(openingRow?.balance ?? 0);
    const periodIn = Number(periodRow?.periodIn ?? 0);
    const periodOut = Number(periodRow?.periodOut ?? 0);
    const closingBalance = openingBalance + periodIn - periodOut;

    return {
      report: 'product-akt-sverka',
      implemented: true,
      bookVariantId: query.bookVariantId,
      warehouseId: query.warehouseId ?? null,
      dateFrom: query.dateFrom ?? null,
      dateTo: query.dateTo ?? null,
      openingBalance: fixed3(openingBalance),
      periodIn: fixed3(periodIn),
      periodOut: fixed3(periodOut),
      closingBalance: fixed3(closingBalance),
      rows: rows.map((row) => ({
        movedAt: new Date(row.movedAt),
        operation: row.operation,
        lotNumber: row.lotNumber,
        counterparty: row.counterparty,
        qtyIn: fixed3(Number(row.qtyIn ?? 0)),
        qtyOut: fixed3(Number(row.qtyOut ?? 0)),
        sourceType: row.sourceType,
        sourceId: Number(row.sourceId),
      })),
    };
  }
}
