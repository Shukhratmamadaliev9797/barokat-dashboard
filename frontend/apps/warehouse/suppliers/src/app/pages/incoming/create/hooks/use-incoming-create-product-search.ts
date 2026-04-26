import { useEffect, useMemo, useState } from 'react';
import { normalizeApiBaseUrl } from '../../services/incoming.api';
import type {
  ProductSearchItem,
  ProductSearchSelection,
} from '../types/incoming-create.types';

export function useIncomingCreateProductSearch() {
  const [selection, setSelection] = useState<ProductSearchSelection | null>(null);
  const [query, setQuery] = useState('');
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [items, setItems] = useState<ProductSearchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!selection) {
      setQuery('');
      setOffset(0);
      setHasMore(true);
      setItems([]);
      setIsLoading(false);
      return;
    }
    setOffset(0);
    setHasMore(true);
    setItems([]);
  }, [query, selection]);

  useEffect(() => {
    if (!selection) return;
    const search = query.trim();
    const controller = new AbortController();
    const timeout = setTimeout(
      async () => {
        setIsLoading(true);
        try {
          const params = new URLSearchParams();
          if (search) params.set('q', search);
          params.set('limit', '50');
          if (offset > 0) params.set('offset', String(offset));
          const response = await fetch(
            `${normalizeApiBaseUrl()}/book-variants/search-incoming?${params.toString()}`,
            { credentials: 'include', signal: controller.signal },
          );
          if (!response.ok) {
            if (offset === 0) setItems([]);
            setHasMore(false);
            return;
          }
          const payload = await response.json().catch(() => []);
          const rows = Array.isArray(payload)
            ? payload
            : Array.isArray(payload?.data)
              ? payload.data
              : [];
          setHasMore(rows.length === 50);
          setItems((prev) => {
            if (offset === 0) return rows;
            const known = new Set(prev.map((item) => Number(item.id)));
            const next = rows.filter((item: ProductSearchItem) => !known.has(Number(item.id)));
            return [...prev, ...next];
          });
        } catch {
          if (offset === 0) setItems([]);
          setHasMore(false);
        } finally {
          setIsLoading(false);
        }
      },
      offset === 0 ? 220 : 0,
    );
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [offset, query, selection]);

  const modalItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        id: Number(item.id),
        title: String(item.title ?? ''),
        section: String(item.categoryName ?? '-'),
        categoryName: String(item.categoryName ?? ''),
        subCategoryName: String(item.subCategoryName ?? ''),
        barcode: String(item.barcode ?? item.code ?? ''),
        stock: item.currentStock ?? 0,
        subtitle: [
          item.barcode ? `Shtrix: ${item.barcode}` : null,
          `Qoldiq: ${item.currentStock ?? 0}`,
        ]
          .filter(Boolean)
          .join(' · '),
      })),
    [items],
  );

  return {
    selection,
    setSelection,
    query,
    setQuery,
    offset,
    setOffset,
    hasMore,
    items: modalItems,
    isLoading,
  };
}

