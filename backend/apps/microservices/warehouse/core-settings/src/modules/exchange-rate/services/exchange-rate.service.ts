import { Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { ExchangeRateHistoryQueryDto } from '../dto/exchange-rate-history-query.dto';
import { ExchangeRateResponseDto } from '../dto/exchange-rate-response.dto';
import { ExchangeRate } from '../entities/exchange-rate.entity';
import { getCurrentExchangeRateWithMeta } from './exchange-rate/exchange-rate-current.helper';
import { getExchangeRateHistory } from './exchange-rate/exchange-rate-history.helper';
import {
  removeExchangeRateById,
  updateCurrentExchangeRate,
} from './exchange-rate/exchange-rate-mutation.helper';
import { resolveUserDisplayNames } from './exchange-rate/exchange-rate-user.helper';

@Injectable()
export class ExchangeRateService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(ExchangeRate)
    private readonly repo: Repository<ExchangeRate>,
  ) {}

  async getCurrent(
    baseCurrency = 'USD',
    quoteCurrency = 'UZS',
  ): Promise<ExchangeRateResponseDto> {
    return getCurrentExchangeRateWithMeta(
      this.repo,
      baseCurrency,
      quoteCurrency,
      (rawUserIds) => resolveUserDisplayNames(this.repo, rawUserIds),
    );
  }

  async updateCurrent(params: {
    userId: string;
    username?: string;
    roleName?: string;
    rate: number;
    baseCurrency?: string;
    quoteCurrency?: string;
  }): Promise<ExchangeRateResponseDto> {
    return updateCurrentExchangeRate({
      dataSource: this.dataSource,
      repo: this.repo,
      userId: params.userId,
      username: params.username,
      rate: params.rate,
      baseCurrency: params.baseCurrency,
      quoteCurrency: params.quoteCurrency,
    });
  }

  async removeById(params: {
    id: number;
    userId: string;
    username?: string;
    roleName?: string;
  }): Promise<ExchangeRateResponseDto> {
    return removeExchangeRateById({
      dataSource: this.dataSource,
      id: params.id,
      userId: params.userId,
    });
  }

  async getHistory(query: ExchangeRateHistoryQueryDto): Promise<{
    count: number;
    results: ExchangeRateResponseDto[];
    totalPages: number;
    page: number;
    limit: number;
  }> {
    return getExchangeRateHistory(this.repo, query, (rawUserIds) =>
      resolveUserDisplayNames(this.repo, rawUserIds),
    );
  }
}
