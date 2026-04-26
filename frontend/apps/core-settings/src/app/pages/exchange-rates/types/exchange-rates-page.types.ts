import type { ExchangeRateItem } from '../../../services/exchange-rates.api';

export type ExchangeRatesFilters = {
  rateQuery: string;
  dateFrom: string;
  dateTo: string;
};

export type ExchangeRatesState = {
  rateInput: string;
  rows: ExchangeRateItem[];
  filters: ExchangeRatesFilters;
  loading: boolean;
  saving: boolean;
  isCreateOpen: boolean;
};
