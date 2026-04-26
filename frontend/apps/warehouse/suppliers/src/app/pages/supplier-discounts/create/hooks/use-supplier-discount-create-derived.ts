import { useMemo } from 'react';
import type {
  IncomingOption,
  SupplierOption,
} from '../../services/supplier-discounts.api';
import type { DiscountLine, IncomingLine } from '../types';
import {
  getDiscountedLinesColumns,
  getIncomingLinesColumns,
} from '../utils';

type Params = {
  suppliers: SupplierOption[];
  supplierId: string;
  supplierQuery: string;
  supplierSearchMode: 'name' | 'phone';
  incomingOptions: IncomingOption[];
  incomingId: string;
  incomingQuery: string;
  incomingDateFilter: string;
  discountPercent: string;
  leftLines: IncomingLine[];
  currentUser: any;
};

export function useSupplierDiscountCreateDerived({
  suppliers,
  supplierId,
  supplierQuery,
  supplierSearchMode,
  incomingOptions,
  incomingId,
  incomingQuery,
  incomingDateFilter,
  discountPercent,
  leftLines,
  currentUser,
}: Params) {
  const selectedSupplierName = useMemo(
    () => suppliers.find((item) => String(item.id) === supplierId)?.name ?? '-',
    [supplierId, suppliers],
  );

  const selectedIncoming = useMemo(
    () => incomingOptions.find((item) => String(item.id) === incomingId),
    [incomingId, incomingOptions],
  );

  const supplierSearchItems = useMemo(
    () =>
      suppliers.map((item) => ({
        id: item.id,
        name: item.name,
        phone: item.phone ?? null,
        address: item.address ?? null,
      })),
    [suppliers],
  );

  const filteredSupplierItems = useMemo(() => {
    const normalizedQuery = supplierQuery.trim().toLowerCase();
    if (!normalizedQuery) return supplierSearchItems;
    return supplierSearchItems.filter((item) =>
      supplierSearchMode === 'phone'
        ? (item.phone ?? '').toLowerCase().includes(normalizedQuery)
        : item.name.toLowerCase().includes(normalizedQuery),
    );
  }, [supplierQuery, supplierSearchItems, supplierSearchMode]);

  const incomingSearchItems = useMemo(() => {
    const q = incomingQuery.trim().toLowerCase();
    const normalizedDateFilter = String(incomingDateFilter ?? '').slice(0, 10);
    return incomingOptions
      .filter((item) => {
        const matchesQuery =
          !q || `${item.documentNumber} ${item.receivedAt}`.toLowerCase().includes(q);
        const itemDate = String(item.receivedAt ?? '').slice(0, 10);
        const matchesDate = !normalizedDateFilter || itemDate === normalizedDateFilter;
        return matchesQuery && matchesDate;
      })
      .map((item) => ({
        id: item.id,
        documentNumber: item.documentNumber,
        receivedAt: item.receivedAt,
      }));
  }, [incomingDateFilter, incomingOptions, incomingQuery]);

  const currentUserName = useMemo(() => {
    const fullName = [currentUser?.name, currentUser?.surname]
      .map((item: unknown) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');
    return fullName || String(currentUser?.username ?? '').trim() || 'Aniqlanmagan';
  }, [currentUser]);

  const incomingTotal = useMemo(
    () => leftLines.reduce((sum, item) => sum + item.totalAmount, 0),
    [leftLines],
  );
  const discountPercentValue = useMemo(() => Number(discountPercent || 0), [discountPercent]);
  const discountedIncomingTotal = useMemo(() => {
    if (!Number.isFinite(discountPercentValue) || discountPercentValue <= 0) {
      return incomingTotal;
    }
    return incomingTotal - (incomingTotal * discountPercentValue) / 100;
  }, [discountPercentValue, incomingTotal]);

  const rightLines = useMemo<DiscountLine[]>(
    () =>
      leftLines.map((item) => {
        const discountedPrice =
          discountPercentValue > 0
            ? item.oldPrice - (item.oldPrice * discountPercentValue) / 100
            : item.oldPrice;
        const newPrice = Number(discountedPrice.toFixed(2));
        return {
          ...item,
          newPrice,
          newTotalAmount: Number((item.quantity * newPrice).toFixed(2)),
        };
      }),
    [discountPercentValue, leftLines],
  );

  const oldTotal = incomingTotal;
  const newTotal = useMemo(
    () => rightLines.reduce((sum, item) => sum + item.newTotalAmount, 0),
    [rightLines],
  );
  const difference = oldTotal - newTotal;

  return {
    selectedSupplierName,
    selectedIncoming,
    filteredSupplierItems,
    incomingSearchItems,
    currentUserName,
    incomingTotal,
    discountPercentValue,
    discountedIncomingTotal,
    rightLines,
    oldTotal,
    newTotal,
    difference,
    incomingLinesColumns: getIncomingLinesColumns(),
    discountedLinesColumns: getDiscountedLinesColumns(),
  };
}
