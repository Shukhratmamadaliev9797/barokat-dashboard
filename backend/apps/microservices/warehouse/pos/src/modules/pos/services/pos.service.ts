import {
  Injectable,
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
} from '../helpers/pos.service.helper';
import {
  getPosPartyBalanceFromRepo,
  listSalesWindowPartiesFromRepo,
} from '../helpers/pos.service-party.helper';
import { searchVariantRows } from '../helpers/pos.service-search.helper';
import { WorkersUserClientService } from '../../workers-client/services/workers-user-client.service';

@Injectable()
export class PosService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    private readonly workersUsers: WorkersUserClientService,
  ) {}

  async searchVariants(
    query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    const currency = query.currency === 'USD' ? 'USD' : 'UZS';
    const priceTier = normalizePosPriceTier(query.priceTier);
    const exchangeRate =
      currency === 'USD'
        ? (await getCurrentExchangeRate(this.dataSource.manager, 'USD', 'UZS'))
            .rate
        : 1;

    const rows = await searchVariantRows({
      dataSource: this.dataSource,
      query,
    });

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
    return listSalesWindowPartiesFromRepo({
      dataSource: this.dataSource,
      query,
    });
  }

  async getPartyBalance(
    query: PosPartyBalanceQueryDto,
  ): Promise<PosPartyBalanceResponseDto> {
    return getPosPartyBalanceFromRepo({
      dataSource: this.dataSource,
      query,
      workersUsers: this.workersUsers,
    });
  }
}
