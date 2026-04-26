import {
  InventoryProductSearchModal,
  type InventoryProductSearchItem,
  type InventoryProductSearchMode,
  type InventoryProductSearchStatus,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { ProductAktSverkaListRow } from '../../services/product-akt-sverka.api';

type Props = {
  open: boolean;
  query: string;
  mode: InventoryProductSearchMode;
  status: InventoryProductSearchStatus;
  items: ProductAktSverkaListRow[];
  onQueryChange: (value: string) => void;
  onModeChange: (mode: InventoryProductSearchMode) => void;
  onClose: () => void;
  onSelect: (id: number) => void;
};

export function ProductAktSverkaSearchModal({
  open,
  query,
  mode,
  status,
  items,
  onQueryChange,
  onModeChange,
  onClose,
  onSelect,
}: Props) {
  const mappedItems = useMemo<InventoryProductSearchItem[]>(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return items
      .filter((item) => {
        if (!normalizedQuery) return true;
        if (mode === 'code') return String(item.code ?? '').toLowerCase().includes(normalizedQuery);
        if (mode === 'qrcode') return false;
        return String(item.title ?? '').toLowerCase().includes(normalizedQuery);
      })
      .map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: `Code: ${item.code || '-'} • Qoldiq: ${item.totalStock}`,
        code: item.code || '-',
        stock: item.totalStock,
      }));
  }, [items, mode, query]);

  return (
    <InventoryProductSearchModal
      open={open}
      query={query}
      mode={mode}
      status={status}
      items={mappedItems}
      onQueryChange={onQueryChange}
      onModeChange={onModeChange}
      onClose={onClose}
      onSelect={(item) => onSelect(item.id)}
    />
  );
}
