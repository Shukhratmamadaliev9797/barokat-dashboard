export type ExchangeRateHistoryRow = {
  id: number | string;
  baseCurrency: string;
  quoteCurrency: string;
  rate: string | number;
  effectiveAt: string | Date;
  changedAt: string | Date;
  changedByUserId: string | null;
};

export type UserNameRow = {
  id: number | string;
  fullName?: string | null;
  username?: string | null;
};
