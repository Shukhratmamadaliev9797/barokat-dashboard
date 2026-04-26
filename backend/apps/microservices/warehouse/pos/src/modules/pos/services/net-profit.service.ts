import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { NetProfitQueryDto } from '../dto/net-profit-query.dto';
import { NetProfitRowResponseDto } from '../dto/net-profit-response.dto';

type NetProfitRow = {
  id: number | string;
  saleDate: Date | string;
  productName: string | null;
  customerName: string | null;
  saleDocumentId: number | string;
  quantity: string | number;
  supplierUnitPrice: string | number;
  saleUnitPrice: string | number;
  profitAmount: string | number;
};

type CustomerTableName = 'client' | 'customer';

@Injectable()
export class NetProfitService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async findAll(query: NetProfitQueryDto): Promise<NetProfitRowResponseDto[]> {
    const customerTable = await this.resolveCustomerTableName();
    const params: Array<string> = [];
    const where: string[] = ['snps.is_active = true', `snps.source_system = 'warehouse_pos'`];

    if (query.dateFrom) {
      params.push(`${query.dateFrom}T00:00:00.000Z`);
      where.push(`snps.sale_date >= $${params.length}`);
    }
    if (query.dateTo) {
      params.push(`${query.dateTo}T23:59:59.999Z`);
      where.push(`snps.sale_date <= $${params.length}`);
    }
    const productQ = String(query.productQ ?? '').trim();
    if (productQ) {
      params.push(`%${productQ}%`);
      where.push(`COALESCE(snps.product_name, '') ILIKE $${params.length}`);
    }
    const customerQ = String(query.customerQ ?? '').trim();
    if (customerQ) {
      params.push(`%${customerQ}%`);
      where.push(
        `COALESCE(NULLIF(${customerTableAlias(customerTable)}.name, ''), NULLIF(sp.name, ''), '') ILIKE $${params.length}`,
      );
    }

    const rows = await this.dataSource.manager.query<NetProfitRow[]>(
      `
      SELECT
        snps.id,
        snps.sale_date AS "saleDate",
        snps.product_name AS "productName",
        COALESCE(NULLIF(${customerTableAlias(customerTable)}.name, ''), NULLIF(sp.name, '')) AS "customerName",
        snps.sale_document_id AS "saleDocumentId",
        snps.quantity,
        snps.supplier_unit_price AS "supplierUnitPrice",
        snps.sale_unit_price AS "saleUnitPrice",
        snps.profit_amount AS "profitAmount"
      FROM sale_net_profit_snapshot snps
      LEFT JOIN sale_document sd
        ON sd.id = snps.sale_document_id
       AND sd."isActive" = true
      LEFT JOIN ${customerTable} ${customerTableAlias(customerTable)}
        ON ${customerTableAlias(customerTable)}.id = sd.party_id
       AND sd.party_type = 'customer'
       AND ${customerTableAlias(customerTable)}."isActive" = true
      LEFT JOIN supplier sp
        ON sp.id = sd.party_id
       AND sd.party_type = 'supplier'
       AND sp."isActive" = true
      WHERE ${where.join(' AND ')}
      ORDER BY snps.sale_date DESC, snps.id DESC
      LIMIT 5000
      `,
      params,
    );

    return rows.map((row) => ({
      id: Number(row.id),
      saleDate: new Date(row.saleDate).toISOString(),
      productName: row.productName ?? null,
      customerName: row.customerName ?? null,
      saleDocumentId: Number(row.saleDocumentId),
      quantity: String(row.quantity ?? '0'),
      supplierUnitPrice: String(row.supplierUnitPrice ?? '0'),
      saleUnitPrice: String(row.saleUnitPrice ?? '0'),
      profitAmount: String(row.profitAmount ?? '0'),
    }));
  }

  private async resolveCustomerTableName(): Promise<CustomerTableName> {
    const rows = await this.dataSource.manager.query<
      Array<{ client: string | null; customer: string | null }>
    >(
      `
      SELECT
        to_regclass('public.client')::text AS client,
        to_regclass('public.customer')::text AS customer
      `,
    );
    const schema = rows[0];
    if (schema?.client) return 'client';
    if (schema?.customer) return 'customer';
    return 'client';
  }
}

function customerTableAlias(table: CustomerTableName): 'cl' | 'cu' {
  return table === 'client' ? 'cl' : 'cu';
}
