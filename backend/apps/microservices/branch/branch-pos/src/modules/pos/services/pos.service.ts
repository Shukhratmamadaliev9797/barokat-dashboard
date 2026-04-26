import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import type { BookVariantSearchQueryDto } from '../dto/book-variant-search-query.dto';
import type { BookVariantSearchResponseDto } from '../dto/book-variant-search-response.dto';
import type { PosPartyBalanceQueryDto } from '../dto/pos-party-balance-query.dto';
import type { PosPartyBalanceResponseDto } from '../dto/pos-party-balance-response.dto';
import type { SalesWindowContextResponseDto } from '../dto/sales-window-context-response.dto';
import type { SalesWindowPartyQueryDto } from '../dto/sales-window-party-query.dto';
import type { SalesWindowPartyResponseDto } from '../dto/sales-window-party-response.dto';
import type { SalesWindowSellerResponseDto } from '../dto/sales-window-seller-response.dto';
import {
  buildVariantText,
  convertUzsPriceToCurrency,
  normalizePosPriceTier,
  pickTierPrice,
  type VariantRow,
} from '../helpers/pos.service.helper';
import {
  getPartyBalance as getPosPartyBalance,
  listSalesWindowParties as listPosSalesWindowParties,
} from '../helpers/pos-party.helper';
import { WorkersUserClientService } from '../../workers-client/services/workers-user-client.service';
@Injectable()
export class PosService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    private readonly workersUsers: WorkersUserClientService,
  ) {}
  async searchVariants(
    query: BookVariantSearchQueryDto,
    branchId: number,
  ): Promise<BookVariantSearchResponseDto[]> {
    const limit = Math.min(50, Math.max(1, Number(query.limit ?? 20)));
    const q = String(query.q ?? '').trim();
    const currency = query.currency === 'USD' ? 'USD' : 'UZS';
    const priceTier = normalizePosPriceTier(query.priceTier);
    const exchangeRate =
      currency === 'USD'
        ? (await getCurrentExchangeRate(this.dataSource.manager, 'USD', 'UZS'))
            .rate
        : 1;
    const params: Array<string | number> = [];
    const conditions: string[] = [
      'bv."isActive" = true',
      'b."isActive" = true',
      'bi."isActive" = true',
      'COALESCE(bi.on_hand_quantity, 0) > 0',
    ];
    if (q) {
      const normalizedCode = q.replace(/[^0-9a-zA-Z]+/g, '');
      params.push(`%${q}%`);
      const textIdx = params.length;
      params.push(`%${normalizedCode}%`);
      const codeIdx = params.length;
      conditions.push(
        `(         b.title ILIKE $${textIdx}         OR COALESCE(bv.code::text, '') ILIKE $${textIdx}         OR COALESCE(bv.barcode::text, '') ILIKE $${textIdx}         OR regexp_replace(lower(COALESCE(bv.code::text, '')), '[^a-z0-9]+', '', 'g')           ILIKE regexp_replace(lower($${codeIdx}), '[^a-z0-9]+', '', 'g')         OR regexp_replace(lower(COALESCE(bv.barcode::text, '')), '[^a-z0-9]+', '', 'g')           ILIKE regexp_replace(lower($${codeIdx}), '[^a-z0-9]+', '', 'g')       )`,
      );
    }
    if (query.itemType) {
      params.push(query.itemType);
      conditions.push(`b.item_type = $${params.length}`);
    }
    if (query.hasIncoming === true) {
      conditions.push('COALESCE(bi.on_hand_quantity, 0) > 0');
    }
    params.push(branchId);
    const branchIdx = params.length;
    params.push(limit);
    const limitIdx = params.length;
    const rows = await this.dataSource.manager.query<VariantRow[]>(
      `       SELECT         bv.id,         bv.book_id AS "bookId",         bv.barcode,         bv.code,         COALESCE(NULLIF(b.product_name, ''), b.title) AS title,         b.item_type AS "itemType",         b.unit,         b.marking,         bv.cover_type AS "coverType",         wl.name AS "writtenLanguage",         cl.name AS "contentLanguage",         bi.selling_price AS "wholesalePrice",         bi.sale_price AS "salePrice",         bi.retail_price AS "retailPrice",         COALESCE(bi.on_hand_quantity, 0) AS "currentStock"       FROM book_variant bv       INNER JOIN book b         ON b.id = bv.book_id       INNER JOIN branch_inventory bi         ON bi.book_variant_id = bv.id        AND bi.branch_id = $${branchIdx}       LEFT JOIN language wl         ON wl.id = bv.written_language_id         AND wl."isActive" = true       LEFT JOIN language cl         ON cl.id = bv.content_language_id         AND cl."isActive" = true       WHERE ${conditions.join(' AND ')}       ORDER BY bv."createdAt" DESC       LIMIT $${limitIdx}       `,
      params,
    );
    return rows.map((row) => ({
      id: Number(row.id),
      bookId: Number(row.bookId),
      barcode: row.barcode ?? null,
      code: row.code,
      title: row.title,
      variantText: buildVariantText(row),
      itemType: row.itemType,
      unit: row.unit ?? null,
      marking: row.marking ?? null,
      currentStock: Number(row.currentStock ?? 0),
      wholesalePrice: convertUzsPriceToCurrency(
        row.wholesalePrice,
        currency,
        exchangeRate,
      ),
      salePrice: convertUzsPriceToCurrency(
        row.salePrice,
        currency,
        exchangeRate,
      ),
      retailPrice: convertUzsPriceToCurrency(
        row.retailPrice,
        currency,
        exchangeRate,
      ),
      selectedPrice:
        convertUzsPriceToCurrency(
          pickTierPrice(row, priceTier),
          currency,
          exchangeRate,
        ) ?? 0,
      priceCurrency: currency,
    }));
  }
  async getSalesWindowContext(): Promise<SalesWindowContextResponseDto> {
    const rate = await getCurrentExchangeRate(
      this.dataSource.manager,
      'USD',
      'UZS',
    );
    return {
      usdRate: rate.rate,
      effectiveAt: rate.effectiveAt.toISOString(),
      currencies: ['UZS', 'USD'],
      priceTiers: ['retail', 'sale', 'wholesale'],
      receiptModes: ['check', 'no-check'],
      paymentChannels: ['cash', 'terminal'],
    };
  }
  async listSalesWindowSellers(
    branchId?: number,
  ): Promise<SalesWindowSellerResponseDto[]> {
    const rows = await this.workersUsers.listActiveUsers(200, branchId);
    return rows.map((row) => ({
      id: Number(row.id),
      username: row.username,
      displayName: row.username,
    }));
  }
  async listSalesWindowParties(
    query: SalesWindowPartyQueryDto,
  ): Promise<SalesWindowPartyResponseDto[]> {
    return listPosSalesWindowParties(this.dataSource, query);
  }
  async getPartyBalance(
    query: PosPartyBalanceQueryDto,
  ): Promise<PosPartyBalanceResponseDto> {
    return getPosPartyBalance(this.dataSource, this.workersUsers, query);
  }
}
