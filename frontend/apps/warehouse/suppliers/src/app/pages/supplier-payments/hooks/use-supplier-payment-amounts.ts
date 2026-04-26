import { useMemo, useState } from 'react';
import {
  formatMoneyInputByCurrency,
  parseMoneyInputByCurrency,
} from '@frontend-nx2/ui';
import type { BalanceCardItem } from '../components/balance-cards';

type SupplierBalances = { uzs: number; usd: number; card: number };

type PaymentTypeValue = 'som' | 'dollar' | 'karta';

function currencySuffix(currency: 'uzs' | 'usd' | 'card') {
  if (currency === 'usd') return 'USD';
  if (currency === 'card') return 'Karta';
  return 'UZS';
}

function balanceLabel(
  direction: 'DEBIT' | 'CREDIT',
  value: number,
  currency: 'uzs' | 'usd' | 'card',
) {
  const isNegative = Number.isFinite(value) && value < 0;
  const base =
    direction === 'CREDIT'
      ? isNegative
        ? "Ta'minotchi haqqi"
        : "Do'kon qarzi"
      : isNegative
        ? "Do'kon haqqi"
        : "Ta'minotchi qarzi";
  return `${base} (${currencySuffix(currency)})`;
}

function formatSupplierAmountInput(
  raw: string,
  paymentType: PaymentTypeValue,
): string {
  return formatMoneyInputByCurrency(
    raw,
    paymentType === 'dollar' ? 'USD' : 'UZS',
    paymentType === 'dollar' ? 2 : 0,
  );
}

export function useSupplierPaymentAmounts(
  balances: SupplierBalances,
  direction: 'DEBIT' | 'CREDIT',
) {
  const [paymentType, setPaymentType] = useState<PaymentTypeValue>('som');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const parsedAmount = useMemo(
    () => parseMoneyInputByCurrency(String(amount ?? '')) || 0,
    [amount],
  );

  const balanceCards = useMemo(
    () => {
      const values = [
        { key: 'uzs', currency: 'uzs' as const, value: balances.uzs },
        { key: 'usd', currency: 'usd' as const, value: balances.usd },
        { key: 'card', currency: 'card' as const, value: balances.card },
      ];
      return values.map(
        (item) =>
          ({
            key: item.key,
            label: balanceLabel(direction, item.value, item.currency),
            value: item.value,
          }) as BalanceCardItem,
      );
    },
    [balances, direction],
  );

  const remainCards = useMemo(() => {
    const safe = Number.isFinite(parsedAmount) ? parsedAmount : 0;
    const sign = direction === 'DEBIT' ? 1 : -1;
    const afterUzs = balances.uzs + (paymentType === 'som' ? safe * sign : 0);
    const afterUsd =
      balances.usd + (paymentType === 'dollar' ? safe * sign : 0);
    const afterCard =
      balances.card + (paymentType === 'karta' ? safe * sign : 0);
    return [
      {
        key: 'after-uzs',
        label: balanceLabel(direction, afterUzs, 'uzs'),
        value: afterUzs,
      },
      {
        key: 'after-usd',
        label: balanceLabel(direction, afterUsd, 'usd'),
        value: afterUsd,
      },
      {
        key: 'after-card',
        label: balanceLabel(direction, afterCard, 'card'),
        value: afterCard,
      },
    ] as BalanceCardItem[];
  }, [balances, direction, parsedAmount, paymentType]);

  const onPaymentTypeChange = (value: PaymentTypeValue) => {
    setPaymentType(value);
    if (amount) {
      setAmount(formatSupplierAmountInput(amount, value));
    }
  };

  const onAmountChange = (value: string) => {
    setAmount(formatSupplierAmountInput(value, paymentType));
  };

  const reset = () => {
    setPaymentType('som');
    setAmount('');
    setNote('');
  };

  const applyDraft = (draft: {
    paymentType: PaymentTypeValue;
    amount: string | number;
    note?: string | null;
  }) => {
    setPaymentType(draft.paymentType);
    setAmount(
      formatSupplierAmountInput(String(draft.amount ?? ''), draft.paymentType),
    );
    setNote(String(draft.note ?? ''));
  };

  return {
    paymentType,
    amount,
    note,
    parsedAmount,
    balanceCards,
    remainCards,
    onPaymentTypeChange,
    onAmountChange,
    onNoteChange: setNote,
    reset,
    applyDraft,
  };
}
