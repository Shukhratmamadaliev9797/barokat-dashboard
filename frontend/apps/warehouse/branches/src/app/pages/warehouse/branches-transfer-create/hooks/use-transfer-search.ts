import { useCallback, useEffect, useRef, useState } from 'react';
import { gatewayApiBase, readJson, toArray } from '../../../../services/branches.api.shared';
import type { SearchVariantItem } from '../../branches-order-create/types';

const SEARCH_LIMIT = 50;
const SOURCE_WAREHOUSE_ID = 1;

export function useTransferSearch() {
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState<SearchVariantItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [loadingMoreResults, setLoadingMoreResults] = useState(false);
  const [hasMoreResults, setHasMoreResults] = useState(true);
  const [searchOffset, setSearchOffset] = useState(0);
  const requestSeqRef = useRef(0);

  const fetchSearchPage = useCallback(
    async (query: string, offset: number, append: boolean) => {
      const requestId = ++requestSeqRef.current;
      if (append) setLoadingMoreResults(true);
      else setSearching(true);

      try {
        const params = new URLSearchParams({
          limit: String(SEARCH_LIMIT),
          offset: String(offset),
          warehouseId: String(SOURCE_WAREHOUSE_ID),
        });
        if (query) params.set('q', query);

        const response = await fetch(
          `${gatewayApiBase()}/book-variants/search?${params.toString()}`,
          { credentials: 'include' },
        );
        if (!response.ok) {
          if (requestId !== requestSeqRef.current || append) return;
          setSearchResults([]);
          setSearchOffset(0);
          setHasMoreResults(false);
          return;
        }

        const payload = await readJson(response);
        if (requestId !== requestSeqRef.current) return;
        const nextRows = toArray<SearchVariantItem>(payload);
        setSearchResults((prev) => (append ? mergeRows(prev, nextRows) : nextRows));

        const loadedCount = nextRows.length;
        setSearchOffset(offset + loadedCount);
        setHasMoreResults(loadedCount >= SEARCH_LIMIT);
      } catch {
        if (requestId !== requestSeqRef.current || append) return;
        setSearchResults([]);
        setSearchOffset(0);
        setHasMoreResults(false);
      } finally {
        if (requestId === requestSeqRef.current) {
          if (append) setLoadingMoreResults(false);
          else setSearching(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    const query = search.trim();
    const timer = window.setTimeout(() => {
      setSearchOffset(0);
      setHasMoreResults(true);
      void fetchSearchPage(query, 0, false);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [fetchSearchPage, search]);

  const loadMoreResults = useCallback(() => {
    if (searching || loadingMoreResults || !hasMoreResults) return;
    void fetchSearchPage(search.trim(), searchOffset, true);
  }, [
    fetchSearchPage,
    hasMoreResults,
    loadingMoreResults,
    search,
    searchOffset,
    searching,
  ]);

  return {
    search,
    setSearch,
    searchResults,
    searching,
    loadingMoreResults,
    hasMoreResults,
    loadMoreResults,
  };
}

function mergeRows(
  previous: SearchVariantItem[],
  incoming: SearchVariantItem[],
) {
  const ids = new Set(previous.map((row) => Number(row.id)));
  const merged = [...previous];
  for (const row of incoming) {
    const id = Number(row.id);
    if (ids.has(id)) continue;
    ids.add(id);
    merged.push(row);
  }
  return merged;
}
