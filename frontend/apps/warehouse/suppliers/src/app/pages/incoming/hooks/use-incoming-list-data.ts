import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchSuppliers, normalizeApiBaseUrl } from '../services';
import type { IncomingListItem } from '../types';

type UseIncomingListDataParams = {
  supplierSearch: string;
  paymentTypeFilter: string;
  dateFrom: string;
  dateTo: string;
};

export function useIncomingListData({
  supplierSearch,
  paymentTypeFilter,
  dateFrom,
  dateTo,
}: UseIncomingListDataParams) {
  const [isLoading, setIsLoading] = useState(true);
  const [rows, setRows] = useState<IncomingListItem[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const apiBase = normalizeApiBaseUrl();
      const [response, suppliers] = await Promise.all([
        fetch(`${apiBase}/purchase-receipts?page=1&limit=100`, {
          credentials: 'include',
        }),
        fetchSuppliers(apiBase),
      ]);
      if (!response.ok) {
        setRows([]);
        setLoadError("Kirimlar ro'yxatini yuklab bo'lmadi");
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        data?: IncomingListItem[];
      } | null;
      const sourceRows = Array.isArray(payload?.data) ? payload.data : [];
      const supplierPhoneById = new Map<number, string | null>(
        suppliers.map((item) => [item.id, item.telephone ?? null]),
      );
      const supplierPhoneByName = new Map<string, string | null>(
        suppliers.map((item) => [item.name.trim().toLowerCase(), item.telephone ?? null]),
      );

      setRows(
        sourceRows.map((row) => {
          const supplierId = Number(row.supplierId ?? 0);
          const supplierNameKey = String(row.supplierName ?? '').trim().toLowerCase();
          const supplierPhone =
            (supplierId > 0 ? supplierPhoneById.get(supplierId) : null) ??
            supplierPhoneByName.get(supplierNameKey) ??
            null;
          return {
            ...row,
            supplierPhone,
          };
        }),
      );
    } catch {
      setRows([]);
      setLoadError("Kirimlar ro'yxatini yuklab bo'lmadi");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredRows = useMemo(() => {
    const normalizedSupplierSearch = supplierSearch.trim().toLowerCase();
    const fromTime = dateFrom ? new Date(`${dateFrom}T00:00:00`).getTime() : NaN;
    const toTime = dateTo ? new Date(`${dateTo}T23:59:59.999`).getTime() : NaN;

    return rows.filter((row) => {
      const matchesSupplierSearch =
        !normalizedSupplierSearch ||
        String(row.supplierName ?? '')
          .toLowerCase()
          .includes(normalizedSupplierSearch) ||
        String(row.supplierPhone ?? '')
          .toLowerCase()
          .includes(normalizedSupplierSearch);

      const matchesPaymentType =
        !paymentTypeFilter || String(row.purchaseCurrency ?? '') === paymentTypeFilter;

      const rowTime = Number.isFinite(new Date(row.createdAt).getTime())
        ? new Date(row.createdAt).getTime()
        : NaN;
      const matchesDateFrom =
        !Number.isFinite(fromTime) ||
        (Number.isFinite(rowTime) && rowTime >= fromTime);
      const matchesDateTo =
        !Number.isFinite(toTime) ||
        (Number.isFinite(rowTime) && rowTime <= toTime);

      return (
        matchesSupplierSearch &&
        matchesPaymentType &&
        matchesDateFrom &&
        matchesDateTo
      );
    });
  }, [supplierSearch, rows, paymentTypeFilter, dateFrom, dateTo]);

  return {
    isLoading,
    loadError,
    filteredRows,
    suppliers: [],
    reload: load,
    retryLoad: load,
  };
}
