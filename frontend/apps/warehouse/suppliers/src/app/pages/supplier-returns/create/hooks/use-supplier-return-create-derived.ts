import { useMemo } from 'react';
import type { SupplierSearchItem } from '@frontend-nx2/ui';
import type { SupplierOption } from '../../services/supplier-returns.api';
import type { ReturnLine } from '../types';
import { toNumber } from '../utils';

type Params = {
  currentUser: any;
  suppliers: SupplierOption[];
  selectedSupplierId: string;
  supplierSearchQuery: string;
  supplierSearchMode: 'name' | 'phone';
  lines: ReturnLine[];
};

export function useSupplierReturnCreateDerived({
  currentUser,
  suppliers,
  selectedSupplierId,
  supplierSearchQuery,
  supplierSearchMode,
  lines,
}: Params) {
  const total = useMemo(
    () =>
      lines.reduce(
        (sum, line) => sum + toNumber(line.qty) * toNumber(line.price),
        0,
      ),
    [lines],
  );
  const totalQty = useMemo(
    () => lines.reduce((sum, line) => sum + toNumber(line.qty), 0),
    [lines],
  );

  const supplierSearchItems = useMemo<SupplierSearchItem[]>(
    () =>
      suppliers.map((item) => ({
        id: item.id,
        name: item.name,
        phone: item.telephone ?? null,
        address: item.address ?? null,
      })),
    [suppliers],
  );
  const filteredSupplierItems = useMemo(() => {
    const query = supplierSearchQuery.trim().toLowerCase();
    if (!query) return supplierSearchItems;
    return supplierSearchItems.filter((item) =>
      supplierSearchMode === 'phone'
        ? String(item.phone ?? '').toLowerCase().includes(query)
        : item.name.toLowerCase().includes(query),
    );
  }, [supplierSearchItems, supplierSearchMode, supplierSearchQuery]);

  const selectedSupplierName = useMemo(
    () => suppliers.find((item) => String(item.id) === selectedSupplierId)?.name ?? '',
    [selectedSupplierId, suppliers],
  );

  const currentUserName = useMemo(() => {
    const fullName = [currentUser?.name, currentUser?.surname]
      .map((item: unknown) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');
    return fullName || String(currentUser?.username ?? '').trim() || 'Aniqlanmagan';
  }, [currentUser]);

  return {
    total,
    totalQty,
    filteredSupplierItems,
    selectedSupplierName,
    currentUserName,
  };
}
