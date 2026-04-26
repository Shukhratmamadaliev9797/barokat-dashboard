import { useEffect, useMemo, useState } from 'react';
import type {
  ClientSearchItem,
  ClientSearchMode,
  ClientSearchStatus,
} from '@frontend-nx2/ui';
import {
  fetchClientById,
  fetchClientsList,
  type ClientItem,
} from '../../../services/clients.api';

type ClientBalances = { uzs: number; usd: number; card: number };

type UseCustomerRefundClientResult = {
  clientOptions: ClientItem[];
  selectedClientId: number | null;
  customerName: string;
  balances: ClientBalances;
  searchOpen: boolean;
  searchStatus: ClientSearchStatus;
  searchQuery: string;
  searchMode: ClientSearchMode;
  searchItems: ClientSearchItem[];
  openSearch: () => void;
  closeSearch: () => void;
  resetClient: () => void;
  onSearchQueryChange: (value: string) => void;
  onSearchModeChange: (value: ClientSearchMode) => void;
  onSelectClient: (item: ClientSearchItem) => void;
  setSelectedClient: (id: number, name: string) => void;
};

export function useCustomerRefundClient(
  apiBase: string,
): UseCustomerRefundClientResult {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchStatus, setSearchStatus] = useState<ClientSearchStatus>('idle');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<ClientSearchMode>('name');
  const [clientOptions, setClientOptions] = useState<ClientItem[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [balances, setBalances] = useState<ClientBalances>({
    uzs: 0,
    usd: 0,
    card: 0,
  });

  useEffect(() => {
    if (!searchOpen) return;
    let cancelled = false;
    setSearchStatus('loading');
    void fetchClientsList(apiBase)
      .then((rows) => {
        if (cancelled) return;
        setClientOptions(rows);
        setSearchStatus('success');
      })
      .catch(() => {
        if (cancelled) return;
        setSearchStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [apiBase, searchOpen]);

  useEffect(() => {
    if (!selectedClientId) {
      setBalances({ uzs: 0, usd: 0, card: 0 });
      return;
    }

    const fromList = clientOptions.find((item) => item.id === selectedClientId);
    if (fromList?.balances) {
      setBalances({
        uzs: Number(fromList.balances.uzs ?? 0),
        usd: Number(fromList.balances.usd ?? 0),
        card: Number(fromList.balances.card ?? 0),
      });
      return;
    }

    let cancelled = false;
    void fetchClientById(apiBase, selectedClientId)
      .then((client) => {
        if (cancelled) return;
        setBalances({
          uzs: Number(client?.balances?.uzs ?? 0),
          usd: Number(client?.balances?.usd ?? 0),
          card: Number(client?.balances?.card ?? 0),
        });
      })
      .catch(() => {
        if (cancelled) return;
        setBalances({ uzs: 0, usd: 0, card: 0 });
      });

    return () => {
      cancelled = true;
    };
  }, [apiBase, clientOptions, selectedClientId]);

  const searchItems = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    const normalizedPhone = keyword.replace(/\D+/g, '');
    const filtered = clientOptions.filter((item) => {
      if (!keyword) return true;
      if (searchMode === 'phone') {
        const sourcePhone = String(
          item.telephone ?? item.telephone2 ?? '',
        ).replace(/\D+/g, '');
        return sourcePhone.includes(normalizedPhone);
      }
      const name = `${item.name ?? ''} ${item.surname ?? ''}`
        .trim()
        .toLowerCase();
      return name.includes(keyword);
    });

    return filtered.map((item) => ({
      id: item.id,
      name: `${item.name ?? ''} ${item.surname ?? ''}`.trim() || `#${item.id}`,
      phone: item.telephone ?? item.telephone2 ?? null,
      subtitle: item.address ?? undefined,
    })) as ClientSearchItem[];
  }, [clientOptions, searchMode, searchQuery]);

  const handleSelectClient = (item: ClientSearchItem) => {
    setSelectedClientId(item.id);
    setCustomerName(item.name);
    const client = clientOptions.find(
      (clientItem) => clientItem.id === item.id,
    );
    setBalances({
      uzs: Number(client?.balances?.uzs ?? 0),
      usd: Number(client?.balances?.usd ?? 0),
      card: Number(client?.balances?.card ?? 0),
    });
    setSearchOpen(false);
  };

  return {
    clientOptions,
    selectedClientId,
    customerName,
    balances,
    searchOpen,
    searchStatus,
    searchQuery,
    searchMode,
    searchItems,
    openSearch: () => setSearchOpen(true),
    closeSearch: () => setSearchOpen(false),
    resetClient: () => {
      setSelectedClientId(null);
      setCustomerName('');
      setBalances({ uzs: 0, usd: 0, card: 0 });
    },
    onSearchQueryChange: setSearchQuery,
    onSearchModeChange: setSearchMode,
    onSelectClient: handleSelectClient,
    setSelectedClient: (id: number, name: string) => {
      setSelectedClientId(id);
      setCustomerName(name);
    },
  };
}
