import { useEffect, useMemo, useState } from 'react';
import { fetchBranchInventory, fetchBranchMe, fetchCategories } from '../services';
import type { InventoryRow } from '../types';
import { resolveVariantLabel } from '../utils';

export function useBranchesInventory() {
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState('');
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
        const [branchPayload, inventory, categories] = await Promise.all([
          fetchBranchMe(),
          fetchBranchInventory(),
          fetchCategories(),
        ]);

        const categoryNameById = new Map<number, string>(
          categories
            .map((item) => [Number(item.id), String(item.name || '').trim()] as const)
            .filter(([id]) => Number.isFinite(id) && id > 0),
        );

        const visibleInventory = inventory
          .filter((item) => Number(item.onHandQuantity) > 0)
          .sort((a, b) => Number(b.onHandQuantity) - Number(a.onHandQuantity));

        const enriched = await Promise.all(
          visibleInventory.map(async (item) => {
            const label = await resolveVariantLabel(item.bookVariantId);
            const normalizedCategoryId = Number(label.categoryId);
            const categoryName =
              label.categoryName?.trim() ||
              (Number.isFinite(normalizedCategoryId) && normalizedCategoryId > 0
                ? categoryNameById.get(normalizedCategoryId) || ''
                : '');

            return {
              ...item,
              ...label,
              categoryId:
                Number.isFinite(normalizedCategoryId) && normalizedCategoryId > 0
                  ? normalizedCategoryId
                  : null,
              categoryName,
            };
          }),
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
    return rows.filter((row) => {
      const matchesQuery =
        !q || [row.productCode, row.productName].join(' ').toLowerCase().includes(q);
      const matchesCategory =
        !categoryId || String(row.categoryId ?? '') === categoryId;
      return matchesQuery && matchesCategory;
    });
  }, [categoryId, query, rows]);

  const categoryOptions = useMemo(() => {
    const map = new Map<string, string>();
    rows.forEach((row) => {
      const id = Number(row.categoryId);
      const name = String(row.categoryName || '').trim();
      if (Number.isFinite(id) && id > 0 && name) {
        map.set(String(id), name);
      }
    });
    return Array.from(map.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name, 'uz'));
  }, [rows]);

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
    categoryId,
    setCategoryId,
    categoryOptions,
    rows: filteredRows,
    loading,
    error,
    branchName,
    totalItems,
    tableHeightClass,
  };
}
