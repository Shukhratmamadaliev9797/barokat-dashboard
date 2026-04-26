import { useCallback, useEffect, useRef, useState } from 'react';
import {
  gatewayApiBase,
  readJson,
  toArray,
} from '../../../../services/branches.api.shared';
import type { SearchVariantItem } from '../types';

type UseBranchesOrderCreateSearchResult = {
  search: string;
  setSearch: (value: string) => void;
  itemType: 'book' | 'product';
  setItemType: (value: 'book' | 'product') => void;
  categoryId: string;
  setCategoryId: (value: string) => void;
  categoryOptions: Array<{ id: number; name?: string }>;
  searchResults: SearchVariantItem[];
  searching: boolean;
  loadingMoreResults: boolean;
  hasMoreResults: boolean;
  loadMoreResults: () => void;
};

export function useBranchesOrderCreateSearch(): UseBranchesOrderCreateSearchResult {
  const SEARCH_LIMIT = 50;
  const requestSeqRef = useRef(0);

  const [search, setSearch] = useState('');
  const [itemType, setItemType] = useState<'book' | 'product'>('book');
  const [categoryId, setCategoryId] = useState('');
  const [categoryOptions, setCategoryOptions] = useState<Array<{ id: number; name?: string }>>(
    [],
  );
  const [searchResults, setSearchResults] = useState<SearchVariantItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [loadingMoreResults, setLoadingMoreResults] = useState(false);
  const [hasMoreResults, setHasMoreResults] = useState(true);
  const [searchOffset, setSearchOffset] = useState(0);

  const fetchSearchPage = useCallback(
    async (
      query: string,
      selectedItemType: 'book' | 'product',
      selectedCategoryId: string,
      offset: number,
      append: boolean,
    ) => {
      const requestId = ++requestSeqRef.current;
      if (append) {
        setLoadingMoreResults(true);
      } else {
        setSearching(true);
      }

      try {
        const params = new URLSearchParams({
          limit: String(SEARCH_LIMIT),
          offset: String(offset),
        });
        if (query) params.set('q', query);
        params.set('itemType', selectedItemType);
        if (selectedCategoryId) params.set('categoryId', selectedCategoryId);

        const response = await fetch(
          `${gatewayApiBase()}/book-variants/search?${params.toString()}`,
          { credentials: 'include' },
        );

        if (!response.ok) {
          if (requestId !== requestSeqRef.current) return;
          if (!append) {
            setSearchResults([]);
            setSearchOffset(0);
            setHasMoreResults(false);
          }
          return;
        }

        const payload = await readJson(response);
        if (requestId !== requestSeqRef.current) return;
        const nextRows = toArray<SearchVariantItem>(payload);

        if (append) {
          setSearchResults((prev) => {
            const ids = new Set(prev.map((row) => Number(row.id)));
            const merged = [...prev];
            for (const row of nextRows) {
              const id = Number(row.id);
              if (ids.has(id)) continue;
              ids.add(id);
              merged.push(row);
            }
            return merged;
          });
        } else {
          setSearchResults(nextRows);
        }

        const loadedCount = nextRows.length;
        setSearchOffset(offset + loadedCount);
        setHasMoreResults(loadedCount >= SEARCH_LIMIT);
      } catch {
        if (requestId !== requestSeqRef.current) return;
        if (!append) {
          setSearchResults([]);
          setSearchOffset(0);
          setHasMoreResults(false);
        }
      } finally {
        if (requestId !== requestSeqRef.current) return;
        if (append) {
          setLoadingMoreResults(false);
        } else {
          setSearching(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;
    const loadCategories = async () => {
      try {
        const response = await fetch(`${gatewayApiBase()}/categories`, {
          credentials: 'include',
        });
        if (!response.ok) {
          if (!cancelled) setCategoryOptions([]);
          return;
        }
        const payload = await readJson(response);
        if (!cancelled) {
          const rows = toArray<{ id: number; name?: string }>(payload).sort((a, b) =>
            (a?.name || '').localeCompare(b?.name || ''),
          );
          setCategoryOptions(rows);
        }
      } catch {
        if (!cancelled) setCategoryOptions([]);
      }
    };
    void loadCategories();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const query = search.trim();
    const timer = window.setTimeout(() => {
      setSearchOffset(0);
      setHasMoreResults(true);
      void fetchSearchPage(query, itemType, categoryId, 0, false);
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };
  }, [categoryId, fetchSearchPage, itemType, search]);

  const loadMoreResults = useCallback(() => {
    if (searching || loadingMoreResults || !hasMoreResults) return;
    void fetchSearchPage(search.trim(), itemType, categoryId, searchOffset, true);
  }, [
    categoryId,
    fetchSearchPage,
    hasMoreResults,
    itemType,
    loadingMoreResults,
    search,
    searchOffset,
    searching,
  ]);

  return {
    search,
    setSearch,
    itemType,
    setItemType,
    categoryId,
    setCategoryId,
    categoryOptions,
    searchResults,
    searching,
    loadingMoreResults,
    hasMoreResults,
    loadMoreResults,
  };
}
