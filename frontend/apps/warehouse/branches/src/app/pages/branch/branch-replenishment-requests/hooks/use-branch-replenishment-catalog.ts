import { useEffect, useMemo, useState } from 'react';
import type {
  BookVariantSearchItem,
  NamedItem,
  VariantIndexItem,
} from '../types/branch-replenishment-requests.types';
import { gatewayApiBase, readJson, toArray, toNumber } from '../utils';

type Params = {
  isBranchUser: boolean;
  isCreateOpen: boolean;
  onSearchError: (message: string) => void;
};

export function useBranchReplenishmentCatalog({
  isBranchUser,
  isCreateOpen,
  onSearchError,
}: Params) {
  const [catalogQuery, setCatalogQuery] = useState('');
  const [catalogItemType, setCatalogItemType] = useState<'book' | 'product'>('book');
  const [filterCategoryId, setFilterCategoryId] = useState('');
  const [filterAuthorId, setFilterAuthorId] = useState('');
  const [filterPublisherId, setFilterPublisherId] = useState('');
  const [filterStock, setFilterStock] = useState<'all' | 'in_stock' | 'out_of_stock'>('all');
  const [catalogPage, setCatalogPage] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const [variantOptions, setVariantOptions] = useState<BookVariantSearchItem[]>([]);
  const [variantIndexById, setVariantIndexById] = useState<Record<number, VariantIndexItem>>({});
  const [authorOptions, setAuthorOptions] = useState<NamedItem[]>([]);
  const [publisherOptions, setPublisherOptions] = useState<NamedItem[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<NamedItem[]>([]);

  const catalogPageSize = 15;

  const catalogItems = useMemo(
    () =>
      variantOptions.map((item) => {
        const indexItem = variantIndexById[item.id];
        return {
          ...item,
          bookId: item.bookId ?? indexItem?.bookId,
          authorId: indexItem?.authorId ?? null,
          publisherId: indexItem?.publisherId ?? null,
          categoryId: indexItem?.categoryId ?? null,
        };
      }),
    [variantOptions, variantIndexById],
  );

  const filteredCatalogItems = useMemo(() => {
    const categoryId = Number(filterCategoryId);
    const authorId = Number(filterAuthorId);
    const publisherId = Number(filterPublisherId);
    return catalogItems.filter((item) => {
      if (item.itemType !== catalogItemType) return false;
      if (Number.isInteger(categoryId) && categoryId > 0 && item.categoryId !== categoryId) return false;
      if (Number.isInteger(authorId) && authorId > 0 && item.authorId !== authorId) return false;
      if (Number.isInteger(publisherId) && publisherId > 0 && item.publisherId !== publisherId) return false;
      const stock = toNumber(item.currentStock);
      if (filterStock === 'in_stock' && stock <= 0) return false;
      if (filterStock === 'out_of_stock' && stock > 0) return false;
      return true;
    });
  }, [
    catalogItemType,
    catalogItems,
    filterAuthorId,
    filterCategoryId,
    filterPublisherId,
    filterStock,
  ]);

  const catalogTotalPages = Math.max(1, Math.ceil(filteredCatalogItems.length / catalogPageSize));
  const pagedCatalogItems = useMemo(() => {
    const safePage = Math.min(Math.max(catalogPage, 1), catalogTotalPages);
    const start = (safePage - 1) * catalogPageSize;
    return filteredCatalogItems.slice(start, start + catalogPageSize);
  }, [catalogPage, catalogTotalPages, filteredCatalogItems]);

  useEffect(() => {
    setCatalogPage(1);
  }, [catalogQuery, filterCategoryId, filterAuthorId, filterPublisherId, filterStock, variantOptions.length]);

  useEffect(() => {
    let cancelled = false;
    if (!isCreateOpen || !isBranchUser) return;
    const loadFilterLookups = async () => {
      const [authorsRes, publishersRes, categoriesRes, variantsRes] = await Promise.all([
        fetch(`${gatewayApiBase()}/authors`, { credentials: 'include' }),
        fetch(`${gatewayApiBase()}/publishers`, { credentials: 'include' }),
        fetch(`${gatewayApiBase()}/categories`, { credentials: 'include' }),
        fetch(`${gatewayApiBase()}/book-variants`, { credentials: 'include' }),
      ]);
      if (cancelled) return;
      if (authorsRes.ok) {
        const payload = await readJson(authorsRes);
        setAuthorOptions(toArray<NamedItem>(payload).sort((a, b) => (a.name || '').localeCompare(b.name || '')));
      }
      if (publishersRes.ok) {
        const payload = await readJson(publishersRes);
        setPublisherOptions(toArray<NamedItem>(payload).sort((a, b) => (a.name || '').localeCompare(b.name || '')));
      }
      if (categoriesRes.ok) {
        const payload = await readJson(categoriesRes);
        setCategoryOptions(toArray<NamedItem>(payload).sort((a, b) => (a.name || '').localeCompare(b.name || '')));
      }
      if (variantsRes.ok) {
        const payload = await readJson(variantsRes);
        const items = toArray<VariantIndexItem>(payload);
        const mapped = items.reduce<Record<number, VariantIndexItem>>((acc, item) => {
          if (Number.isInteger(item.id) && item.id > 0) acc[item.id] = item;
          return acc;
        }, {});
        setVariantIndexById(mapped);
      }
    };
    void loadFilterLookups();
    return () => {
      cancelled = true;
    };
  }, [isBranchUser, isCreateOpen]);

  useEffect(() => {
    let cancelled = false;
    const query = catalogQuery.trim();
    if (!isCreateOpen || !isBranchUser) {
      setIsSearching(false);
      setVariantOptions([]);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsSearching(true);
      const params = new URLSearchParams({ limit: '50' });
      if (query) params.set('q', query);
      try {
        const response = await fetch(`${gatewayApiBase()}/book-variants/search?${params.toString()}`, {
          credentials: 'include',
          signal: controller.signal,
        });
        if (!response.ok) {
          if (!cancelled) {
            setVariantOptions([]);
            onSearchError('Mahsulot qidirishda xatolik yuz berdi');
          }
          return;
        }
        const payload = await readJson(response);
        if (!cancelled) setVariantOptions(toArray<BookVariantSearchItem>(payload));
      } catch (errorValue) {
        if (!cancelled && (errorValue as Error).name !== 'AbortError') {
          setVariantOptions([]);
          onSearchError('Mahsulot qidirishda xatolik yuz berdi');
        }
      } finally {
        if (!cancelled) setIsSearching(false);
      }
    }, 250);
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [catalogQuery, isBranchUser, isCreateOpen, onSearchError]);

  return {
    authorOptions,
    catalogItemType,
    catalogPage,
    catalogQuery,
    catalogTotalPages,
    categoryOptions,
    filterAuthorId,
    filterCategoryId,
    filterPublisherId,
    filterStock,
    isSearching,
    pagedCatalogItems,
    publisherOptions,
    setCatalogItemType,
    setCatalogPage,
    setCatalogQuery,
    setFilterAuthorId,
    setFilterCategoryId,
    setFilterPublisherId,
    setFilterStock,
    setVariantOptions,
    variantOptions,
  };
}
