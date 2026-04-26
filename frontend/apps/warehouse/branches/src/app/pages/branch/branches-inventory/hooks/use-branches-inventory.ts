import { useEffect, useMemo, useState } from 'react';
import { gatewayApiBase } from '../../../../services/branches.api.shared';
import { resolveVariantLabel } from '../utils';
import type { BranchInventoryItem } from '../../../../services/branches.api';
import type { BranchInventoryFilterField, InventoryRow } from '../types';

export function useBranchesInventory() {
  const [query, setQuery] = useState('');
  const [filterField, setFilterField] =
    useState<BranchInventoryFilterField>('productName');
  const [rows, setRows] = useState<InventoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [branchName, setBranchName] = useState('');

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [branchRes, inventoryRes] = await Promise.all([
          fetch(`${gatewayApiBase()}/branch/me`, { credentials: 'include' }),
          fetch(`${gatewayApiBase()}/branch/inventory`, {
            credentials: 'include',
          }),
        ]);

        if (!branchRes.ok) {
          throw new Error("Fillial ma'lumotini yuklab bo'lmadi");
        }
        if (!inventoryRes.ok) {
          throw new Error("Inventarni yuklab bo'lmadi");
        }

        const branchPayload = (await branchRes.json().catch(() => null)) as {
          name?: string;
          id?: number;
        } | null;
        const inventoryPayload = (await inventoryRes
          .json()
          .catch(() => null)) as unknown;
        const inventory = Array.isArray(inventoryPayload)
          ? (inventoryPayload as BranchInventoryItem[])
          : [];

        const visibleInventory = inventory
          .filter((item) => Number(item.onHandQuantity) > 0)
          .sort((a, b) => Number(b.onHandQuantity) - Number(a.onHandQuantity));

        const enriched = await Promise.all(
          visibleInventory.map(async (item) => ({
            ...item,
            ...(await resolveVariantLabel(item.bookVariantId)),
          })),
        );

        if (!mounted) return;
        setBranchName(
          branchPayload?.name?.trim() ||
            `Fillial #${Number(branchPayload?.id ?? 0) || '-'}`,
        );
        setRows(enriched);
      } catch (err) {
        if (!mounted) return;
        setRows([]);
        setBranchName('');
        setError(
          err instanceof Error ? err.message : "Inventarni yuklab bo'lmadi",
        );
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      String(row[filterField] ?? '')
        .toLowerCase()
        .includes(q),
    );
  }, [filterField, query, rows]);

  const totalItems = useMemo(
    () =>
      filteredRows.reduce(
        (sum, row) => sum + Number(row.onHandQuantity || 0),
        0,
      ),
    [filteredRows],
  );

  const tableHeightClass =
    filteredRows.length > 8 ? 'max-h-[560px] min-h-[320px]' : 'min-h-[220px]';

  return {
    query,
    setQuery,
    filterField,
    setFilterField,
    rows: filteredRows,
    loading,
    error,
    branchName,
    totalItems,
    tableHeightClass,
  };
}
