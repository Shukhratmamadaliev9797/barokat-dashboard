import { useEffect, useMemo, useState } from 'react';
import type { InventoryListRow } from '../../books/services/inventory-data.api';
import { loadInventoryRows } from '../../books/services/inventory-data.api';

type Params = {
  searchParams: URLSearchParams;
  setSearchParams: (params: URLSearchParams, options?: { replace?: boolean }) => void;
};

export function useProductsPageData({ searchParams, setSearchParams }: Params) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [manufacturedPlaceFilter, setManufacturedPlaceFilter] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [rows, setRows] = useState<InventoryListRow[]>([]);
  const [currentPage, setCurrentPage] = useState(() => {
    const value = Number(searchParams.get('page'));
    return Number.isInteger(value) && value > 0 ? value : 1;
  });
  const pageSize = 12;

  const reload = async () => {
    try {
      setRows(await loadInventoryRows('product'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void reload();
  }, []);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesQuery = !normalized || row.title.toLowerCase().includes(normalized);
      const matchesCategory = !categoryFilter || row.mainCategory === categoryFilter;
      const matchesManufacturedPlace =
        !manufacturedPlaceFilter || row.publisher === manufacturedPlaceFilter;
      return matchesQuery && matchesCategory && matchesManufacturedPlace;
    });
  }, [categoryFilter, manufacturedPlaceFilter, query, rows]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryFilter, manufacturedPlaceFilter, query, rows]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  useEffect(() => {
    const pageInUrl = searchParams.get('page');
    const desired = currentPage > 1 ? String(currentPage) : null;
    if ((pageInUrl ?? null) === desired) return;
    const next = new URLSearchParams(searchParams);
    if (desired) next.set('page', desired);
    else next.delete('page');
    setSearchParams(next, { replace: true });
  }, [currentPage, searchParams, setSearchParams]);

  const categories = useMemo(
    () =>
      [
        ...new Set(rows.map((row) => row.mainCategory).filter((value) => value && value !== '-')),
      ].sort((a, b) => a.localeCompare(b)),
    [rows],
  );

  const manufacturedPlaces = useMemo(
    () =>
      [
        ...new Set(rows.map((row) => row.publisher).filter((value) => value && value !== '-')),
      ].sort((a, b) => a.localeCompare(b)),
    [rows],
  );

  return {
    query,
    setQuery,
    categoryFilter,
    setCategoryFilter,
    manufacturedPlaceFilter,
    setManufacturedPlaceFilter,
    isLoading,
    rows,
    setRows,
    filteredRows,
    currentPage,
    setCurrentPage,
    categories,
    manufacturedPlaces,
    reload,
  };
}
