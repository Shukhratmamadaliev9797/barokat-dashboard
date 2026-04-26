import { useMemo, useState } from 'react';
import { parseMoneyInputByCurrency } from '@frontend-nx2/ui';
import {
  formatCustomerAmountInput,
  type PaymentTypeValue,
} from '../../customer-refunds/types';
import type { BalanceCardItem } from '../../customer-refunds/components/create/balance-cards';

type ClientBalances = { uzs: number; usd: number; card: number };

function currencySuffix(currency: 'uzs' | 'usd' | 'card') {
  if (currency === 'usd') return 'USD';
  if (currency === 'card') return 'Karta';
  return 'UZS';
}

function resolveClientBalanceLabel(
  value: number,
  currency: 'uzs' | 'usd' | 'card',
  phase: 'current' | 'after',
) {
  const prefix = phase === 'after' ? "To'lovdan keyin " : '';
  const base = Number.isFinite(value) && value < 0 ? 'xaridor haqqi' : 'xaridor qarzi';
  return `${prefix}${base} (${currencySuffix(currency)})`;
}

type UseCustomerPaymentAmountsResult = {
  paymentType: PaymentTypeValue;
  customerAmount: string;
  note: string;
  parsedCustomerAmount: number;
  balanceCards: BalanceCardItem[];
  remainCards: BalanceCardItem[];
  onPaymentTypeChange: (value: PaymentTypeValue) => void;
  onCustomerAmountChange: (value: string) => void;
  onNoteChange: (value: string) => void;
  applyDraft: (draft: {
    paymentType?: PaymentTypeValue;
    customerAmount?: string;
    note?: string;
  }) => void;
  resetAmounts: () => void;
};

export function useCustomerPaymentAmounts(
  balances: ClientBalances,
): UseCustomerPaymentAmountsResult {
  const [paymentType, setPaymentType] = useState<PaymentTypeValue>('som');
  const [customerAmount, setCustomerAmount] = useState('');
  const [note, setNote] = useState('');

  const parsedCustomerAmount = useMemo(
    () => parseMoneyInputByCurrency(String(customerAmount ?? '')) || 0,
    [customerAmount],
  );

  const balanceCards = useMemo(
    () =>
      [
        {
          key: 'uzs',
          label: resolveClientBalanceLabel(balances.uzs, 'uzs', 'current'),
          value: balances.uzs,
        },
        {
          key: 'usd',
          label: resolveClientBalanceLabel(balances.usd, 'usd', 'current'),
          value: balances.usd,
        },
        {
          key: 'card',
          label: resolveClientBalanceLabel(balances.card, 'card', 'current'),
          value: balances.card,
        },
      ] as BalanceCardItem[],
    [balances],
  );

  const remainCards = useMemo(() => {
    const amount = Number.isFinite(parsedCustomerAmount)
      ? parsedCustomerAmount
      : 0;
    return [
      {
        key: 'paymentRemainUzs',
        value: balances.uzs - (paymentType === 'som' ? amount : 0),
        label: resolveClientBalanceLabel(
          balances.uzs - (paymentType === 'som' ? amount : 0),
          'uzs',
          'after',
        ),
      },
      {
        key: 'paymentRemainUsd',
        value: balances.usd - (paymentType === 'dollar' ? amount : 0),
        label: resolveClientBalanceLabel(
          balances.usd - (paymentType === 'dollar' ? amount : 0),
          'usd',
          'after',
        ),
      },
      {
        key: 'paymentRemainCard',
        value: balances.card - (paymentType === 'karta' ? amount : 0),
        label: resolveClientBalanceLabel(
          balances.card - (paymentType === 'karta' ? amount : 0),
          'card',
          'after',
        ),
      },
    ] as BalanceCardItem[];
  }, [balances, parsedCustomerAmount, paymentType]);

  const handleCustomerAmountChange = (value: string) => {
    setCustomerAmount(formatCustomerAmountInput(value, paymentType));
  };

  const handlePaymentTypeChange = (value: PaymentTypeValue) => {
    setPaymentType(value);
    if (customerAmount) {
      setCustomerAmount(formatCustomerAmountInput(customerAmount, value));
    }
  };

  const resetAmounts = () => {
    setPaymentType('som');
    setCustomerAmount('');
    setNote('');
  };

  const applyDraft = (draft: {
    paymentType?: PaymentTypeValue;
    customerAmount?: string;
    note?: string;
  }) => {
    setPaymentType(draft.paymentType ?? 'som');
    setCustomerAmount(draft.customerAmount ?? '');
    setNote(draft.note ?? '');
  };

  return {
    paymentType,
    customerAmount,
    note,
    parsedCustomerAmount,
    balanceCards,
    remainCards,
    onPaymentTypeChange: handlePaymentTypeChange,
    onCustomerAmountChange: handleCustomerAmountChange,
    onNoteChange: setNote,
    applyDraft,
    resetAmounts,
  };
}
