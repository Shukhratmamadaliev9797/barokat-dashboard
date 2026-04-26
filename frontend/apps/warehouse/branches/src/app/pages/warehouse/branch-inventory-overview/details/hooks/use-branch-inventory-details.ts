import { useEffect, useMemo, useRef, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import type { BranchInfo, BranchInventoryItem, InventoryRow } from '../types';
import { gatewayApiCandidates, resolveVariantLabel, toArray, toObject } from '../utils';
import { useBranchInventoryPriceEditor } from './use-branch-inventory-price-editor';

type Params = {
  branchId: number;
};

export function useBranchInventoryDetails({ branchId }: Params) {
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const [branch, setBranch] = useState<BranchInfo | null>(null);
  const [rows, setRows] = useState<InventoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  const priceEditor = useBranchInventoryPriceEditor({ branchId, setRows });

  useEffect(() => {
    if (!Number.isInteger(branchId) || branchId <= 0) {
      setLoading(false);
      toastRef.current.error("Noto'g'ri fillial tanlandi.");
      return;
    }

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      let permissionDenied = false;
      let inventoryEndpointMissing = false;

      for (const base of gatewayApiCandidates()) {
        try {
          const [branchRes, inventoryRes] = await Promise.all([
            fetch(`${base}/branches/${branchId}`, { credentials: 'include' }),
            fetch(`${base}/branches/${branchId}/inventory`, {
              credentials: 'include',
            }),
          ]);

          if (branchRes.status === 403 || inventoryRes.status === 403) {
            permissionDenied = true;
            continue;
          }
          if (inventoryRes.status === 404) {
            inventoryEndpointMissing = true;
            continue;
          }
          if (!branchRes.ok || !inventoryRes.ok) continue;

          const branchPayload = await branchRes.json().catch(() => null);
          const inventoryPayload = await inventoryRes.json().catch(() => null);

          const branchData = toObject<{ id?: number; name?: string }>(branchPayload);
          const inventoryItems = toArray<BranchInventoryItem>(inventoryPayload)
            .filter((item) => Number(item.onHandQuantity ?? 0) > 0)
            .sort(
              (a, b) =>
                Number(b.onHandQuantity ?? 0) - Number(a.onHandQuantity ?? 0),
            );

          const enriched = await Promise.all(
            inventoryItems.map(async (item) => ({
              ...item,
              ...(await resolveVariantLabel(base, Number(item.bookVariantId))),
            })),
          );

          if (cancelled) return;

          setBranch({
            id: Number(branchData?.id ?? branchId),
            name: String(branchData?.name ?? `Fillial #${branchId}`),
          });
          setRows(enriched);
          setLoading(false);
          return;
        } catch {
          continue;
        }
      }

      if (cancelled) return;
      setRows([]);
      setLoading(false);

      if (permissionDenied) {
        toastRef.current.error("Ushbu sahifani ko'rish uchun ruxsat yo'q.");
        return;
      }
      if (inventoryEndpointMissing) {
        toastRef.current.error("Inventar ma'lumotini yuklab bo'lmadi.");
        return;
      }

      toastRef.current.error("Ma'lumotlarni yuklab bo'lmadi. Qayta urinib ko'ring.");
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [branchId]);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return rows;

    return rows.filter((row) =>
      [row.productName, row.categoryName].join(' ').toLowerCase().includes(normalized),
    );
  }, [query, rows]);

  return {
    branch,
    filteredRows,
    loading,
    query,
    setQuery,
    ...priceEditor,
  };
}
