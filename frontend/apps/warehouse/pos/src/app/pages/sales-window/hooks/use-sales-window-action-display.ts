import { useCallback } from 'react';
import { ACTIONS } from '../constants';
import type { PartyOption, PosRowItem } from '../types';

type Params = {
  currencyMode: 'USD' | 'UZS';
  selectedParty: PartyOption | null;
  rows: PosRowItem[];
  checkMode: 'check' | 'no-check' | null;
  paymentMode: 'cash' | 'terminal' | null;
  isRecentSalesModalOpen: boolean;
  isCustomerPaymentModalOpen: boolean;
};

export function useSalesWindowActionDisplay({
  currencyMode,
  selectedParty,
  rows,
  checkMode,
  paymentMode,
  isRecentSalesModalOpen,
  isCustomerPaymentModalOpen,
}: Params) {
  const resolveActionLabel = useCallback(
    (action: (typeof ACTIONS)[number]) =>
      action.key === 'currency'
        ? currencyMode === 'USD'
          ? 'Dollar'
          : "So'm"
        : action.label,
    [currencyMode],
  );

  const resolveActionIcon = useCallback(
    (action: (typeof ACTIONS)[number]) => {
      if (action.key !== 'currency') return action.icon;
      return currencyMode === 'USD' ? 'usd' : 'uzs';
    },
    [currencyMode],
  );

  const resolveActionActive = useCallback(
    (action: (typeof ACTIONS)[number]) =>
      (action.key === 'customer' && Boolean(selectedParty)) ||
      (action.key === 'wholesale-price' &&
        rows.length > 0 &&
        rows.every((row) => row.priceTier === 'wholesale')) ||
      (action.key === 'check' && checkMode === 'check') ||
      (action.key === 'no-check' && checkMode === 'no-check') ||
      (action.key === 'cash' && paymentMode === 'cash') ||
      (action.key === 'terminal' && paymentMode === 'terminal') ||
      (action.key === 'customer-payment' && isCustomerPaymentModalOpen) ||
      (action.key === 'sales-history' && isRecentSalesModalOpen),
    [
      checkMode,
      isCustomerPaymentModalOpen,
      isRecentSalesModalOpen,
      paymentMode,
      rows,
      selectedParty,
    ],
  );

  return { resolveActionLabel, resolveActionIcon, resolveActionActive };
}
