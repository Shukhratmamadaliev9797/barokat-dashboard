import { useEffect, useMemo, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  type InventoryProductSearchMode,
  type InventoryProductSearchStatus,
} from '@frontend-nx2/ui';
import {
  fetchCurrentWarehouseInventory,
  normalizeApiBaseUrl,
} from '../../services/inventory.api';
import type {
  BookVariantSearchItem,
  DraftLine,
} from '../types/inventory-create.types';
import {
  normalizeSearchCode,
  normalizeSearchText,
} from '../utils/inventory-create.utils';

function toNullableNumber(value: unknown): number | null {
  if (value == null || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

type Params = {
  lines: DraftLine[];
  setLines: Dispatch<SetStateAction<DraftLine[]>>;
};

export function useInventoryCreateSearch({ lines, setLines }: Params) {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchModalRowId, setSearchModalRowId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<InventoryProductSearchMode>('name');
  const [searchStatus, setSearchStatus] = useState<InventoryProductSearchStatus>('idle');
  const [searchResults, setSearchResults] = useState<BookVariantSearchItem[]>([]);
  const [inventoryByVariantId, setInventoryByVariantId] = useState<
    Record<number, { onHandQuantity: number; warehousePurchasePrice: number | null }> | null
  >(null);

  useEffect(() => {
    if (!isSearchModalOpen) return;
    let isCancelled = false;

    const loadInventory = async () => {
      try {
        const rows = await fetchCurrentWarehouseInventory();
        if (isCancelled) return;
        const next = rows.reduce(
          (acc, row) => {
            acc[row.bookVariantId] = {
              onHandQuantity: Number(row.onHandQuantity ?? 0),
              warehousePurchasePrice:
                row.warehousePurchasePrice == null
                  ? null
                  : Number(row.warehousePurchasePrice),
            };
            return acc;
          },
          {} as Record<number, { onHandQuantity: number; warehousePurchasePrice: number | null }>,
        );
        setInventoryByVariantId(next);
      } catch {
        setInventoryByVariantId(null);
      }
    };

    void loadInventory();
    return () => {
      isCancelled = true;
    };
  }, [isSearchModalOpen]);

  useEffect(() => {
    if (!isSearchModalOpen) {
      setSearchResults([]);
      setSearchStatus('idle');
      return;
    }

    const query = searchQuery.trim();
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearchStatus('loading');
      try {
        const apiBase = normalizeApiBaseUrl();
        const queryPart = query ? `?q=${encodeURIComponent(query)}&limit=50` : '?limit=50';
        const response = await fetch(`${apiBase}/book-variants/search${queryPart}`, {
          credentials: 'include',
          signal: controller.signal,
        });
        if (!response.ok) return setSearchStatus('error');

        const payload = (await response.json().catch(() => [])) as unknown;
        const source = Array.isArray(payload)
          ? payload
          : payload && typeof payload === 'object' && Array.isArray((payload as { data?: unknown[] }).data)
            ? (payload as { data: unknown[] }).data
            : [];

        const normalized = source
          .map((item) => {
            if (!item || typeof item !== 'object') return null;
            const raw = item as Record<string, unknown>;
            const id = Number(raw.id ?? 0);
            if (!Number.isInteger(id) || id <= 0) return null;
            return {
              id,
              code: String(raw.code ?? ''),
              title: String(raw.title ?? ''),
              productName: raw.productName ? String(raw.productName) : null,
              barcode: raw.barcode ? String(raw.barcode) : null,
              unit: raw.unit ? String(raw.unit) : null,
              currentStock: Number(raw.currentStock ?? 0),
              incomingCount: Number(raw.incomingCount ?? 0),
              incomingPrice: raw.incomingPrice != null ? Number(raw.incomingPrice) : null,
              wholesalePrice: toNullableNumber(
                raw.wholesalePrice ?? raw.wholesale_price,
              ),
              salePrice: toNullableNumber(raw.salePrice ?? raw.sale_price),
              retailPrice: toNullableNumber(raw.retailPrice ?? raw.retail_price),
            } as BookVariantSearchItem;
          })
          .filter((item): item is BookVariantSearchItem => item !== null)
          .filter(
            (item) =>
              inventoryByVariantId === null ||
              Object.prototype.hasOwnProperty.call(inventoryByVariantId, item.id),
          )
          .map((item) => {
            const warehouseLine =
              inventoryByVariantId === null ? null : inventoryByVariantId[item.id];
            return {
              ...item,
              currentStock: Number(
                warehouseLine?.onHandQuantity ?? item.currentStock ?? 0,
              ),
              incomingPrice:
                warehouseLine?.warehousePurchasePrice == null
                  ? item.incomingPrice
                  : Number(warehouseLine.warehousePurchasePrice),
            };
          })
          .filter((item) => {
            if (!query) return true;
            if (searchMode === 'name') {
              const title = (item.productName ?? '').trim() || item.title;
              const normalizedTextQuery = normalizeSearchText(query);
              const normalizedCodeQuery = normalizeSearchCode(query);
              return (
                normalizeSearchText(title).includes(normalizedTextQuery) ||
                normalizeSearchCode(item.code).includes(normalizedCodeQuery)
              );
            }
            if (searchMode === 'qrcode') {
              return normalizeSearchCode(item.barcode ?? item.code).includes(normalizeSearchCode(query));
            }
            return normalizeSearchCode(item.code).includes(normalizeSearchCode(query));
          });

        setSearchResults(normalized);
        setSearchStatus('success');
      } catch {
        setSearchResults([]);
        setSearchStatus('error');
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [inventoryByVariantId, isSearchModalOpen, searchMode, searchQuery]);

  const searchModalItems = useMemo(
    () => searchResults.map((item) => ({
      ...item,
      title: (item.productName ?? '').trim() || item.title,
      subtitle: `${item.code} · Birlik: ${item.unit ?? 'dona'} · Qoldiq: ${item.currentStock} · Kirimlar: ${item.incomingCount}`,
    })),
    [searchResults],
  );

  const resetSearchModal = () => {
    setIsSearchModalOpen(false);
    setSearchModalRowId(null);
    setSearchQuery('');
    setSearchResults([]);
    setSearchStatus('idle');
  };

  const openSearchModalForLine = (localId: number) => {
    const line = lines.find((item) => item.localId === localId);
    setSearchModalRowId(localId);
    setSearchMode('name');
    setSearchQuery(line?.search ?? '');
    setSearchResults([]);
    setSearchStatus('idle');
    setIsSearchModalOpen(true);
  };

  const handleSearchSelect = (item: BookVariantSearchItem) => {
    if (!searchModalRowId) return;
    const title = (item.productName ?? '').trim() || item.title;

    setLines((prev) => prev.map((line) => (line.localId !== searchModalRowId ? line : {
      ...line,
      bookVariantId: item.id,
      search: title,
      code: item.code,
      title,
      unit: item.unit ? String(item.unit) : 'dona',
      systemQuantity: Number(item.currentStock ?? 0),
      incomingCount: Number(item.incomingCount ?? 0),
      countedQuantity: Number(item.currentStock ?? 0),
      differenceQuantity: 0,
      unitCost: Number(item.incomingPrice ?? 0).toFixed(2),
      differenceAmount: '0.00',
    })));

    resetSearchModal();
  };

  return {
    handleSearchSelect,
    isSearchModalOpen,
    openSearchModalForLine,
    resetSearchModal,
    searchModalItems,
    searchMode,
    searchQuery,
    searchStatus,
    setSearchMode,
    setSearchQuery,
  };
}
