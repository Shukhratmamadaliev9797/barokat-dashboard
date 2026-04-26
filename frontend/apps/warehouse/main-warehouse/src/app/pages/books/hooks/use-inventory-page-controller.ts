import { useEffect, useMemo, useState } from 'react';
import {
  checkVariantHardDelete,
  hardDeleteInventoryVariant,
  loadInventoryRows,
  updateVariantHideFromWebApp,
  type InventoryListRow,
} from '../services/inventory-data.api';
import { normalizeSearchText } from '../components/search-utils';
import { simplifyHardDeleteReasons } from '../utils/inventory-hard-delete.utils';

type Params = {
  t: (key: string) => string;
  toast: { error: (message: string) => void; success: (message: string) => void };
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

export function useInventoryPageController({ t, toast }: Params) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [publisherFilter, setPublisherFilter] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [rows, setRows] = useState<InventoryListRow[]>([]);
  const [hardDeleteTargetId, setHardDeleteTargetId] = useState<number | null>(null);
  const [isHardDeleting, setIsHardDeleting] = useState(false);
  const [hardDeleteBlockedReasons, setHardDeleteBlockedReasons] = useState<string[]>([]);

  const reload = async (withLoading = false) => {
    if (withLoading) setIsLoading(true);
    setLoadError(null);
    try {
      setRows(await loadInventoryRows('book'));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Sahifani yuklashda xatolik yuz berdi";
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
    void reload(true);
  }, []);

  const filteredRows = useMemo(() => {
    const normalized = normalizeSearchText(query);
    return rows.filter((row) => {
      const matchesQuery =
        !normalized ||
        [row.code, row.title, row.mainCategory, row.subCategory, row.barcode].some((value) =>
          normalizeSearchText(String(value ?? '')).includes(normalized),
        );
      const matchesCategory = !categoryFilter || row.mainCategory === categoryFilter;
      const matchesPublisher = !publisherFilter || row.publisher === publisherFilter;
      const matchesAuthor = !authorFilter || row.author === authorFilter;
      return matchesQuery && matchesCategory && matchesPublisher && matchesAuthor;
    });
  }, [authorFilter, categoryFilter, publisherFilter, query, rows]);

  const categories = useMemo(
    () => [...new Set(rows.map((row) => row.mainCategory).filter((value) => value && value !== '-'))].sort((a, b) => a.localeCompare(b)),
    [rows],
  );
  const publishers = useMemo(
    () => [...new Set(rows.map((row) => row.publisher).filter((value) => value && value !== '-'))].sort((a, b) => a.localeCompare(b)),
    [rows],
  );
  const authors = useMemo(
    () => [...new Set(rows.map((row) => row.author).filter((value) => value && value !== '-'))].sort((a, b) => a.localeCompare(b)),
    [rows],
  );

  const requestHardDelete = async (id: number) => {
    const status = await checkVariantHardDelete(id);
    if (!status) {
      toast.error("O'chirishni tekshirib bo'lmadi");
      return;
    }
    if (!status.canDelete) {
      setHardDeleteBlockedReasons(simplifyHardDeleteReasons(status.reasons));
      return;
    }
    setHardDeleteTargetId(id);
  };

  const confirmHardDelete = async () => {
    if (hardDeleteTargetId === null) return;
    setIsHardDeleting(true);
    const status = await checkVariantHardDelete(hardDeleteTargetId);
    if (!status) {
      setIsHardDeleting(false);
      toast.error("O'chirishni tekshirib bo'lmadi");
      return;
    }
    if (!status.canDelete) {
      setIsHardDeleting(false);
      setHardDeleteTargetId(null);
      setHardDeleteBlockedReasons(simplifyHardDeleteReasons(status.reasons));
      return;
    }
    const ok = await hardDeleteInventoryVariant(hardDeleteTargetId);
    setIsHardDeleting(false);
    if (!ok) {
      toast.error("O'chirib bo'lmadi");
      return;
    }
    setHardDeleteTargetId(null);
    toast.success("Muvaffaqiyatli o'chirildi");
    await reload();
  };

  const toggleHideFromWebApp = async (id: number, checked: boolean) => {
    const previousRows = rows;
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, hideFromWebApp: checked } : row)));
    const ok = await updateVariantHideFromWebApp(id, checked);
    if (!ok) {
      setRows(previousRows);
      toast.error("Saqlab bo'lmadi");
      return;
    }
    toast.success('Saqlandi');
  };

  const resetFilters = () => {
    setQuery('');
    setCategoryFilter('');
    setPublisherFilter('');
    setAuthorFilter('');
  };
  const translatedAddBookLabel =
    t('app.inventory.addBook') === 'app.inventory.addBook'
      ? "Kitob qo'shish"
      : t('app.inventory.addBook');
  const addBookLabel = translatedAddBookLabel.replace(/^\+\s*/, '');

  return {
    t,
    query,
    setQuery,
    categoryFilter,
    setCategoryFilter,
    publisherFilter,
    setPublisherFilter,
    authorFilter,
    setAuthorFilter,
    isLoading,
    loadError,
    filteredRows,
    categories,
    publishers,
    authors,
    hardDeleteTargetId,
    setHardDeleteTargetId,
    isHardDeleting,
    hardDeleteBlockedReasons,
    setHardDeleteBlockedReasons,
    requestHardDelete,
    confirmHardDelete,
    toggleHideFromWebApp,
    resetFilters,
    retryLoad: () => void reload(true),
    labels: {
      pageTitle:
        t('app.inventory.title') === 'app.inventory.title'
          ? "Kitoblar ro'yxati"
          : t('app.inventory.title'),
      addBookLabel:
        addBookLabel,
      searchPlaceholder:
        t('app.inventory.searchPlaceholder') === 'app.inventory.searchPlaceholder'
          ? "Code yoki kitob nomi bo'yicha qidirish..."
          : t('app.inventory.searchPlaceholder'),
    },
  };
}
