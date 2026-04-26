import { useEffect, useMemo, useState } from 'react';
import {
  formatUzsInput,
  formatUsdInput,
  parseMoneyInputByCurrency,
  type ClientSearchItem,
  type ClientSearchMode,
  useToast,
} from '@frontend-nx2/ui';
import { extractErrorMessage } from '../../../shared/network/utils/error-message';
import {
  clientsApiCandidates,
  readJson,
  toClientOptions,
  type ClientOption,
} from '../components/customer-payment-modal.utils';
import type { BalanceCardItem } from '../components/supplier-payment-balance-cards';
import { useCustomerPaymentUsdRate } from './use-customer-payment-usd-rate';

type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

export type CustomerPaymentType = 'som' | 'dollar' | 'karta';

type Params = {
  isOpen: boolean;
  currentUserName: string;
  onClose: () => void;
  onSaved?: () => void;
};

function resolveClientBalanceLabel(
  value: number,
  currency: 'uzs' | 'usd' | 'card',
  phase: 'current' | 'after',
): string {
  const prefix = phase === 'after' ? "To'lovdan keyin " : '';
  const labelByCurrency =
    currency === 'usd' ? 'USD' : currency === 'card' ? 'Karta' : 'UZS';
  const base =
    Number.isFinite(value) && value < 0 ? 'xaridor haqqi' : 'xaridor qarzi';
  return `${prefix}${base} (${labelByCurrency})`;
}

export function useCustomerPaymentModalController({
  isOpen,
  currentUserName,
  onClose,
  onSaved,
}: Params) {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number>(0);
  const [paymentType, setPaymentType] = useState<CustomerPaymentType>('som');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<ClientSearchMode>('name');
  const [searchStatus, setSearchStatus] = useState<SearchStatus>('idle');
  const [balances, setBalances] = useState({ uzs: 0, usd: 0, card: 0 });
  const usdRate = useCustomerPaymentUsdRate(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setLoading(true);
    setSearchStatus('loading');
    void (async () => {
      for (const base of clientsApiCandidates()) {
        try {
          const response = await fetch(`${base}/clients`, {
            credentials: 'include',
          });
          if (!response.ok) {
            if (response.status === 404) continue;
            continue;
          }
          const payload = await readJson<unknown>(response);
          if (!cancelled) {
            setClients(toClientOptions(payload));
            setSearchStatus('success');
            setLoading(false);
          }
          return;
        } catch {
          continue;
        }
      }

      if (!cancelled) {
        setClients([]);
        setSearchStatus('error');
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedCustomerId(0);
    setPaymentType('som');
    setAmount('');
    setNote('');
    setSearchOpen(false);
    setSearchQuery('');
    setSearchMode('name');
    setBalances({ uzs: 0, usd: 0, card: 0 });
  }, [isOpen]);

  const selectedCustomer = useMemo(
    () => clients.find((item) => item.id === selectedCustomerId) ?? null,
    [clients, selectedCustomerId],
  );

  useEffect(() => {
    if (!selectedCustomerId) {
      setBalances({ uzs: 0, usd: 0, card: 0 });
      return;
    }

    if (selectedCustomer?.balances) {
      setBalances({
        uzs: Number(selectedCustomer.balances.uzs ?? 0),
        usd: Number(selectedCustomer.balances.usd ?? 0),
        card: Number(selectedCustomer.balances.card ?? 0),
      });
      return;
    }

    let cancelled = false;
    void (async () => {
      for (const base of clientsApiCandidates()) {
        try {
          const response = await fetch(`${base}/clients/${selectedCustomerId}`, {
            credentials: 'include',
          });
          if (!response.ok) {
            if (response.status === 404) continue;
            continue;
          }
          const payload = await readJson<unknown>(response);
          const rows = toClientOptions(payload);
          const detailed = rows[0];
          if (!cancelled && detailed) {
            setBalances({
              uzs: Number(detailed.balances.uzs ?? 0),
              usd: Number(detailed.balances.usd ?? 0),
              card: Number(detailed.balances.card ?? 0),
            });
          }
          return;
        } catch {
          continue;
        }
      }
      if (!cancelled) setBalances({ uzs: 0, usd: 0, card: 0 });
    })();

    return () => {
      cancelled = true;
    };
  }, [selectedCustomer?.balances, selectedCustomerId]);

  const searchItems = useMemo<ClientSearchItem[]>(
    () =>
      clients.map((item) => ({
        id: item.id,
        name: item.displayName,
        phone: item.telephone ?? item.telephone2 ?? null,
        subtitle: item.address ?? undefined,
      })),
    [clients],
  );

  const filteredClientItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return searchItems;
    const normalizedPhone = query.replace(/\D+/g, '');
    return searchItems.filter((item) =>
      searchMode === 'phone'
        ? String(item.phone ?? '')
            .replace(/\D+/g, '')
            .includes(normalizedPhone)
        : item.name.toLowerCase().includes(query),
    );
  }, [searchItems, searchMode, searchQuery]);

  const parsedAmount = parseMoneyInputByCurrency(
    amount,
    paymentType === 'dollar' ? 'USD' : 'UZS',
  );

  const remainBalances = {
    uzs: balances.uzs - (paymentType === 'som' ? parsedAmount : 0),
    usd: balances.usd - (paymentType === 'dollar' ? parsedAmount : 0),
    card: balances.card - (paymentType === 'karta' ? parsedAmount : 0),
  };

  const currentDate = useMemo(() => new Date().toLocaleString('ru-RU'), [isOpen]);
  const formattedUsdRate = useMemo(() => {
    if (!usdRate || !Number.isFinite(usdRate)) return '-';
    return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 2 }).format(usdRate);
  }, [usdRate]);

  const infoItems = [
    { label: 'Sana', value: currentDate },
    { label: 'Foydalanuvchi', value: currentUserName || '-' },
    { label: 'USD/UZS kursi', value: formattedUsdRate },
  ];

  const balanceCards: BalanceCardItem[] = [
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
  ];

  const remainCards: BalanceCardItem[] = [
    {
      key: 'after-uzs',
      label: resolveClientBalanceLabel(remainBalances.uzs, 'uzs', 'after'),
      value: remainBalances.uzs,
    },
    {
      key: 'after-usd',
      label: resolveClientBalanceLabel(remainBalances.usd, 'usd', 'after'),
      value: remainBalances.usd,
    },
    {
      key: 'after-card',
      label: resolveClientBalanceLabel(remainBalances.card, 'card', 'after'),
      value: remainBalances.card,
    },
  ];

  const submit = async () => {
    if (!selectedCustomerId) {
      toast.error("Xaridorni tanlang");
      return;
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      toast.error("To'lov summasini kiriting");
      return;
    }

    if (paymentType === 'dollar' && (!usdRate || usdRate <= 0)) {
      toast.error('USD kursi topilmadi');
      return;
    }

    setSaving(true);
    const paymentTypeMap = {
      som: 'SOM',
      dollar: 'DOLLAR',
      karta: 'KARTA',
    } as const;
    const payload = {
      clientId: selectedCustomerId,
      paymentType: paymentTypeMap[paymentType],
      customerAmount: parsedAmount,
      cashAmount: parsedAmount,
      warehouseName: 'Asosiy ombor',
      paymentDate: new Date().toISOString(),
      exchangeRate:
        Number.isFinite(Number(usdRate ?? 0)) && Number(usdRate ?? 0) > 0
          ? Number(usdRate)
          : 1,
      notes: note.trim() || undefined,
      createdByUser: currentUserName || undefined,
    };

    let lastErrorMessage = "Xaridor to'lovini saqlab bo'lmadi";
    for (const base of clientsApiCandidates()) {
      try {
        const response = await fetch(`${base}/customer-payments`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          if (response.status === 404) continue;
          const errorPayload = await readJson<unknown>(response);
          lastErrorMessage = extractErrorMessage(errorPayload);
          continue;
        }

        setSaving(false);
        toast.success("Xaridor to'lovi saqlandi");
        onSaved?.();
        onClose();
        return;
      } catch {
        continue;
      }
    }

    setSaving(false);
    toast.error(lastErrorMessage);
  };

  const onAmountChange = (value: string) =>
    setAmount(
      paymentType === 'dollar' ? formatUsdInput(value, 2) : formatUzsInput(value, 2),
    );

  const onPaymentTypeChange = (value: CustomerPaymentType) => {
    setPaymentType(value);
    if (!amount) return;
    setAmount(value === 'dollar' ? formatUsdInput(amount, 2) : formatUzsInput(amount, 2));
  };

  return {
    loading,
    saving,
    infoItems,
    selectedCustomer,
    paymentType,
    amount,
    note,
    balanceCards,
    remainCards,
    searchOpen,
    searchQuery,
    searchMode,
    searchStatus,
    filteredClientItems,
    selectedCustomerId,
    setSearchOpen,
    setSearchQuery,
    setSearchMode,
    setSelectedCustomerId,
    onPaymentTypeChange,
    onAmountChange,
    setNote,
    submit,
  };
}
