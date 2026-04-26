export type AnyRecord = Record<string, unknown>;

export type ExchangeRateItem = {
  id: number;
  baseCurrency: string;
  quoteCurrency: string;
  rate: number;
  effectiveAt: string;
  changedByUserId: string | null;
  changedByUserName?: string | null;
  changedAt: string;
};
