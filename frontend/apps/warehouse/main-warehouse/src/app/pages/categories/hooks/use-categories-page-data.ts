import { useEffect, useMemo, useState } from 'react';
import { fetchCategoryRows } from '../services/categories.api';
import type { CategoryRow } from '../types/categories.types';

type Params = {
  searchParams: URLSearchParams;
  setSearchParams: (params: URLSearchParams, options?: { replace?: boolean }) => void;
};

type LoadError = {
  type: 'network' | 'unknown';
  message: string;
};

function isNetworkErrorMessage(message: string) {
  const normalized = message.toLowerCase();
  return (
    normalized.includes('failed to fetch') ||
    normalized.includes('network') ||
    normalized.includes('load failed') ||
    normalized.includes('connection') ||
    normalized.includes('timeout')
  );
}

export function useCategoriesPageData({ searchParams, setSearchParams }: Params) {
  const [query, setQuery] = useState('');
  const [itemTypeFilter, setItemTypeFilter] = useState<'all' | 'book' | 'product'>('all');
  const [rows, setRows] = useState<CategoryRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryRow | null>(null);
  const [currentPage, setCurrentPage] = useState(() => {
    const value = Number(searchParams.get('page'));
    return Number.isInteger(value) && value > 0 ? value : 1;
  });

  const load = async (withLoading = true) => {
    if (withLoading) setIsLoading(true);
    setLoadError(null);
    try {
      setRows(await fetchCategoryRows());
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Bo'limlar ro'yxatini yuklashda xatolik yuz berdi";
      setRows([]);
      setLoadError({
        type: isNetworkErrorMessage(message) ? 'network' : 'unknown',
        message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const byType = itemTypeFilter === 'all' ? rows : rows.filter((row) => row.itemType === itemTypeFilter);
    if (!normalized) return byType;
    return byType
      .map((row) => {
        const childMatches = (row.children ?? []).filter((child) =>
          [child.name, child.parentName, child.slug, child.itemType].some((value) =>
            String(value).toLowerCase().includes(normalized),
          ),
        );
        const selfMatches = [row.name, row.parentName, row.slug, row.itemType].some((value) =>
          String(value).toLowerCase().includes(normalized),
        );
        if (!selfMatches && childMatches.length === 0) return null;
        return { ...row, children: selfMatches ? row.children : childMatches };
      })
      .filter((row): row is CategoryRow => Boolean(row));
  }, [itemTypeFilter, query, rows]);

  useEffect(() => {
    setCurrentPage(1);
  }, [itemTypeFilter, query, rows]);

  useEffect(() => {
    const pageInUrl = searchParams.get('page');
    const desired = currentPage > 1 ? String(currentPage) : null;
    if ((pageInUrl ?? null) === desired) return;
    const next = new URLSearchParams(searchParams);
    if (desired) next.set('page', desired);
    else next.delete('page');
    setSearchParams(next, { replace: true });
  }, [currentPage, searchParams, setSearchParams]);

  return {
    query,
    setQuery,
    itemTypeFilter,
    setItemTypeFilter,
    rows,
    isLoading,
    loadError,
    selectedCategory,
    setSelectedCategory,
    filteredRows,
    currentPage,
    setCurrentPage,
    load,
    retryLoad: () => void load(true),
  };
}
