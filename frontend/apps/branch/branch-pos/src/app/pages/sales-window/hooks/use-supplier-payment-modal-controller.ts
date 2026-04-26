import { useEffect, useMemo, useState } from 'react';
import {
  formatUzsInput,
  formatUsdInput,
  parseMoneyInputByCurrency,
  type SupplierSearchItem,
  type SupplierSearchMode,
  useToast,
} from '@frontend-nx2/ui';
import {
  readJson,
  suppliersApiBase,
  toSupplierOptions,
  type SupplierOption,
} from '../components/supplier-payment-modal.utils';
import type { BalanceCardItem } from '../components/supplier-payment-balance-cards';
import { useSupplierUsdRate } from './use-supplier-usd-rate';

type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

export type PaymentType = 'som' | 'dollar' | 'karta';

type Params = {
  isOpen: boolean;
  currentUserName: string;
  onClose: () => void;
  onSaved?: () => void;
};

export function useSupplierPaymentModalController({
  isOpen,
  currentUserName,
  onClose,
  onSaved,
}: Params) {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [selectedSupplierId, setSelectedSupplierId] = useState<number>(0);
  const [paymentType, setPaymentType] = useState<PaymentType>('som');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<SupplierSearchMode>('name');
  const [searchStatus, setSearchStatus] = useState<SearchStatus>('idle');
  const usdRate = useSupplierUsdRate(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    setSearchStatus('loading');
    void fetch(`${suppliersApiBase()}/suppliers`, { credentials: 'include' })
      .then((response) => (response.ok ? readJson<unknown>(response) : null))
      .then((payload) => {
        setSuppliers(toSupplierOptions(payload));
        setSearchStatus('success');
      })
      .catch(() => setSearchStatus('error'))
      .finally(() => setLoading(false));
  }, [isOpen]);

  const selectedSupplier = useMemo(
    () => suppliers.find((item) => item.id === selectedSupplierId) ?? null,
    [selectedSupplierId, suppliers],
  );
  const supplierItems = useMemo<SupplierSearchItem[]>(
    () =>
      suppliers.map((item) => ({
        id: item.id,
        name: item.name,
        phone: item.telephone ?? null,
      })),
    [suppliers],
  );
  const filteredSupplierItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return supplierItems;
    return supplierItems.filter((item) =>
      searchMode === 'phone'
        ? String(item.phone ?? '').toLowerCase().includes(query)
        : item.name.toLowerCase().includes(query),
    );
  }, [searchMode, searchQuery, supplierItems]);

  const parsedAmount = parseMoneyInputByCurrency(
    amount,
    paymentType === 'dollar' ? 'USD' : 'UZS',
  );
  const currentBalances = {
    uzs: Number(selectedSupplier?.balances?.uzs ?? 0),
    usd: Number(selectedSupplier?.balances?.usd ?? 0),
    card: Number(selectedSupplier?.balances?.card ?? 0),
  };
  const remainBalances = {
    uzs: currentBalances.uzs - (paymentType === 'som' ? parsedAmount : 0),
    usd: currentBalances.usd - (paymentType === 'dollar' ? parsedAmount : 0),
    card: currentBalances.card - (paymentType === 'karta' ? parsedAmount : 0),
  };
  const currentDate = useMemo(() => new Date().toLocaleString('ru-RU'), [isOpen]);
  const formattedUsdRate = useMemo(() => {
    if (!usdRate || !Number.isFinite(usdRate)) return '-';
    return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 2 }).format(usdRate);
  }, [usdRate]);
  const infoItems = [
    { label: 'Sana', value: currentDate },
    { label: 'Foydalanuvchi', value: currentUserName || '-' },
    { label: 'Ombor', value: 'Asosiy ombor' },
    { label: 'USD/UZS kursi', value: formattedUsdRate },
  ];
  const balanceCards: BalanceCardItem[] = [
    { key: 'uzs', label: "Joriy qarz (So'm)", value: currentBalances.uzs },
    { key: 'usd', label: 'Joriy qarz (USD)', value: currentBalances.usd },
    { key: 'card', label: 'Joriy qarz (Karta)', value: currentBalances.card },
  ];
  const remainCards: BalanceCardItem[] = [
    { key: 'after-uzs', label: "Qoladigan qarz (So'm)", value: remainBalances.uzs },
    { key: 'after-usd', label: 'Qoladigan qarz (USD)', value: remainBalances.usd },
    { key: 'after-card', label: 'Qoladigan qarz (Karta)', value: remainBalances.card },
  ];

  const submit = async () => {
    if (!selectedSupplierId) return toast.error("Ta'minotchini tanlang");
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0)
      return toast.error("To'lov summasini kiriting");
    setSaving(true);
    const methodMap = {
      som: { currency: 'UZS', paymentMethod: 'CASH_UZS' },
      dollar: { currency: 'USD', paymentMethod: 'CASH_USD' },
      karta: { currency: 'CARD', paymentMethod: 'CARD' },
    } as const;
    const mapped = methodMap[paymentType];
    const response = await fetch(
      `${suppliersApiBase()}/suppliers/${selectedSupplierId}/payments`,
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          amount: parsedAmount,
          currency: mapped.currency,
          paymentMethod: mapped.paymentMethod,
          direction: 'CREDIT',
          transactionDate: new Date().toISOString(),
          notes: note.trim() || undefined,
        }),
      },
    );
    setSaving(false);
    if (!response.ok) return toast.error("To'lovni saqlab bo'lmadi");
    toast.success("To'lov saqlandi");
    onSaved?.();
    onClose();
  };

  const onAmountChange = (value: string) =>
    setAmount(paymentType === 'dollar' ? formatUsdInput(value) : formatUzsInput(value));

  return {
    loading,
    saving,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    searchMode,
    setSearchMode,
    searchStatus,
    filteredSupplierItems,
    selectedSupplierId,
    setSelectedSupplierId,
    selectedSupplier,
    paymentType,
    setPaymentType,
    amount,
    onAmountChange,
    note,
    setNote,
    infoItems,
    balanceCards,
    remainCards,
    submit,
  };
}
