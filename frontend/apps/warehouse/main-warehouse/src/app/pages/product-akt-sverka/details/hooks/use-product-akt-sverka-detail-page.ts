import { useEffect, useMemo, useState } from 'react';
import type {
  InventoryProductSearchMode,
  InventoryProductSearchStatus,
} from '@frontend-nx2/ui';
import {
  fetchProductAktSverkaList,
  fetchProductAktSverkaMeta,
  fetchProductAktSverkaReport,
  type ProductAktSverkaListRow,
  type ProductAktSverkaMeta,
  type ProductAktSverkaReport,
} from '../../services/product-akt-sverka.api';
import { formatYmd, toYmdLocal } from '../utils/product-akt-sverka-detail.utils';

export function useProductAktSverkaDetailPage(bookVariantId: number) {
  const [meta, setMeta] = useState<ProductAktSverkaMeta | null>(null);
  const [report, setReport] = useState<ProductAktSverkaReport | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(true);
  const [loadingReport, setLoadingReport] = useState(false);

  const [isProductSearchOpen, setIsProductSearchOpen] = useState(false);
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [productSearchMode, setProductSearchMode] =
    useState<InventoryProductSearchMode>('name');
  const [productSearchStatus, setProductSearchStatus] =
    useState<InventoryProductSearchStatus>('idle');
  const [productOptions, setProductOptions] = useState<ProductAktSverkaListRow[]>([]);

  const [dateFrom, setDateFrom] = useState(() => {
    const today = new Date();
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 6);
    return toYmdLocal(lastWeekStart);
  });
  const [dateTo, setDateTo] = useState(() => toYmdLocal(new Date()));

  useEffect(() => {
    let cancelled = false;
    const loadMeta = async () => {
      setLoadingMeta(true);
      const payload = await fetchProductAktSverkaMeta(bookVariantId);
      if (cancelled) return;
      setMeta(payload);
      setLoadingMeta(false);
    };
    if (bookVariantId > 0) void loadMeta();
    else setLoadingMeta(false);
    return () => {
      cancelled = true;
    };
  }, [bookVariantId]);

  useEffect(() => {
    let cancelled = false;
    const loadReport = async () => {
      if (bookVariantId <= 0) return;
      setLoadingReport(true);
      const payload = await fetchProductAktSverkaReport({
        bookVariantId,
        dateFrom,
        dateTo,
        warehouseId: 1,
      });
      if (cancelled) return;
      setReport(payload);
      setLoadingReport(false);
    };
    void loadReport();
    return () => {
      cancelled = true;
    };
  }, [bookVariantId, dateFrom, dateTo]);

  useEffect(() => {
    let cancelled = false;
    const loadProducts = async () => {
      setProductSearchStatus('loading');
      try {
        const rows = await fetchProductAktSverkaList();
        if (cancelled) return;
        setProductOptions(rows);
        setProductSearchStatus('success');
      } catch {
        if (cancelled) return;
        setProductOptions([]);
        setProductSearchStatus('error');
      }
    };
    void loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  const rows = useMemo(() => report?.rows ?? [], [report]);
  const saldoDateLabel = useMemo(
    () => (dateFrom ? formatYmd(dateFrom) : formatYmd(new Date().toISOString())),
    [dateFrom],
  );

  return {
    meta,
    report,
    rows,
    loadingMeta,
    loadingReport,
    dateFrom,
    dateTo,
    setDateFrom,
    setDateTo,
    saldoDateLabel,
    isProductSearchOpen,
    setIsProductSearchOpen,
    productSearchQuery,
    setProductSearchQuery,
    productSearchMode,
    setProductSearchMode,
    productSearchStatus,
    productOptions,
  };
}
