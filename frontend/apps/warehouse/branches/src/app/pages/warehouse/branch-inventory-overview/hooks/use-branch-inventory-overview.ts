import { useEffect, useMemo, useState } from 'react';
import type { BranchInventoryOverviewRow } from '../types';
import { gatewayApiCandidates, normalizeBranch, toArray } from '../utils';

type LoadError = {
  type: 'network' | 'unknown';
  message: string;
};

export function useBranchInventoryOverview() {
  const [rows, setRows] = useState<BranchInventoryOverviewRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setLoadError(null);
      for (const base of gatewayApiCandidates()) {
        const response = await fetch(`${base}/branches`, {
          credentials: 'include',
        }).catch(() => null);
        if (!response?.ok) continue;

        const payload = await response.json().catch(() => null);
        const nextRows = toArray<Record<string, unknown>>(payload)
          .map(normalizeBranch)
          .filter((item): item is BranchInventoryOverviewRow => item !== null)
          .sort((a, b) => b.inventoryCount - a.inventoryCount);

        const quantityByBranchId = new Map<number, number>();
        await Promise.all(
          nextRows.map(async (branch) => {
            const inventoryRes = await fetch(`${base}/branches/${branch.id}/inventory`, {
              credentials: 'include',
            }).catch(() => null);
            if (!inventoryRes?.ok) {
              quantityByBranchId.set(branch.id, 0);
              return;
            }
            const inventoryPayload = await inventoryRes.json().catch(() => null);
            const lines = toArray<{ onHandQuantity?: number | string | null }>(inventoryPayload);
            const total = lines.reduce((sum, line) => sum + Number(line.onHandQuantity ?? 0), 0);
            quantityByBranchId.set(branch.id, total);
          }),
        );

        if (cancelled) return;
        setRows(
          nextRows.map((row) => ({
            ...row,
            totalOnHandQuantity: quantityByBranchId.get(row.id) ?? row.totalOnHandQuantity ?? 0,
          })),
        );
        setLoading(false);
        return;
      }

      if (cancelled) return;
      setRows([]);
      setLoading(false);
      setLoadError({
        type: 'unknown',
        message: "Ma'lumotlarni yuklab bo'lmadi. Qayta urinib ko'ring.",
      });
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [reloadTick]);

  const branchOptions = useMemo(
    () =>
      [...rows]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((row) => ({ id: String(row.id), name: row.name })),
    [rows],
  );

  const filteredRows = useMemo(() => {
    if (!selectedBranchId) return rows;
    const id = Number(selectedBranchId);
    return rows.filter((item) => item.id === id);
  }, [rows, selectedBranchId]);

  return {
    branchOptions,
    filteredRows,
    loadError,
    retryLoad: () => setReloadTick((prev) => prev + 1),
    loading,
    selectedBranchId,
    setSelectedBranchId,
  };
}
