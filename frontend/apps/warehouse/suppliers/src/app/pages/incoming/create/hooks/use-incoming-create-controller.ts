import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useIncomingCreateRouteParams } from './use-incoming-create-route-params';
import { useIncomingCreateRows } from './use-incoming-create-rows';
import { useIncomingCreateSuppliers } from './use-incoming-create-suppliers';
import { useIncomingCreateUsdRate } from './use-incoming-create-usd-rate';
import { useIncomingCreateEditLoad } from './use-incoming-create-edit-load';
import { useIncomingCreateSubmit } from './use-incoming-create-submit';
import { useIncomingCreateProductSearch } from './use-incoming-create-product-search';
import { useIncomingCreateProductDetails } from './use-incoming-create-product-details';
import { J, Me, Oe, ht, resolveSelectedUnit, vt } from '../utils';
import type { IncomingCurrency, ProductSearchItem } from '../types/incoming-create.types';

function nowLocalDateTimeValue() {
  const date = new Date();
  const yyyy = date.getFullYear();
  const mm = `${date.getMonth() + 1}`.padStart(2, '0');
  const dd = `${date.getDate()}`.padStart(2, '0');
  const hh = `${date.getHours()}`.padStart(2, '0');
  const mi = `${date.getMinutes()}`.padStart(2, '0');
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
}

export function useIncomingCreateController() {
  const { editReceiptId, isEditMode } = useIncomingCreateRouteParams();
  const authUser = useSelector((state: any) => state.auth.user);

  const [currency, setCurrency] = useState<IncomingCurrency>('UZS');
  const [usdRate, setUsdRate] = useState('');
  const [receivedAt, setReceivedAt] = useState(nowLocalDateTimeValue());
  const [extraCost, setExtraCost] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [loadingInitial, setLoadingInitial] = useState(isEditMode);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [editReloadToken, setEditReloadToken] = useState(0);

  const suppliers = useIncomingCreateSuppliers();
  const rows = useIncomingCreateRows(extraCost, currency);
  const productSearch = useIncomingCreateProductSearch();
  const [pendingProduct, setPendingProduct] = useState<{ rowId: number; item: ProductSearchItem } | null>(null);
  const productDetails = useIncomingCreateProductDetails(pendingProduct?.item ?? null);

  const handleCurrencyChange = useCallback((value: IncomingCurrency) => setCurrency(value), []);
  const handleReceivedAtChange = useCallback((value: string) => setReceivedAt(value), []);
  const handleExtraCostChange = useCallback((value: string) => setExtraCost(value), []);
  const handlePaymentAmountChange = useCallback((value: string) => setPaymentAmount(value), []);
  const handleDueDateChange = useCallback((value: string) => setDueDate(value), []);
  const handleNotesChange = useCallback((value: string) => setNotes(value), []);
  const handleUsdRateChange = useCallback((value: string) => setUsdRate(value), []);
  const handleSupplierChange = useCallback(
    (name: string, id?: number) => {
      suppliers.setSupplierName(name);
      suppliers.setSupplierId(id);
    },
    [suppliers.setSupplierId, suppliers.setSupplierName],
  );

  const submit = useIncomingCreateSubmit({
    isEditMode,
    editReceiptId,
    supplierId: suppliers.supplierId,
    currency,
    supplierPaymentMethod: currency === 'USD' ? 'CASH_USD' : 'CASH_UZS',
    usdRate,
    totalExtraCost: extraCost,
    paymentAmount,
    dueDate,
    notes,
    receivedAt,
    rows: rows.rows,
    supplierTotal: rows.totals.supplierTotal,
  });

  useIncomingCreateUsdRate({ usdRate, onUsdRateChange: setUsdRate });
  useIncomingCreateEditLoad({
    isEditMode,
    editReceiptId,
    suppliers: suppliers.suppliers,
    onCurrencyChange: handleCurrencyChange,
    onReceivedAtChange: handleReceivedAtChange,
    onExtraCostChange: handleExtraCostChange,
    onPaymentAmountChange: handlePaymentAmountChange,
    onDueDateChange: handleDueDateChange,
    onNotesChange: handleNotesChange,
    onUsdRateChange: handleUsdRateChange,
    onSupplierChange: handleSupplierChange,
    hydrateRows: rows.hydrateRows,
    reloadSignal: editReloadToken,
    onEditLoadStart: () => {
      setLoadingInitial(true);
      setLoadError(null);
    },
    onEditLoadSuccess: () => {
      setLoadingInitial(false);
      setLoadError(null);
    },
    onEditLoadError: (message) => {
      setLoadingInitial(false);
      setLoadError(message);
    },
  });

  useEffect(() => {
    if (!isEditMode) {
      setLoadingInitial(false);
      setLoadError(null);
    }
  }, [isEditMode]);

  useEffect(() => {
    rows.setRowsWithRecalc(rows.rows);
  }, [currency, extraCost]);

  const openProductSearch = (rowId: number, field: 'barcode' | 'title') => {
    const row = rows.rows.find((item) => item.id === rowId);
    productSearch.setQuery(field === 'barcode' ? row?.barcode ?? '' : row?.title ?? '');
    productSearch.setSelection({ rowId, field });
  };

  const selectProductFromSearch = (item: ProductSearchItem) => {
    if (!productSearch.selection) return;
    setPendingProduct({ rowId: productSearch.selection.rowId, item });
    productSearch.setSelection(null);
    productSearch.setQuery('');
    productSearch.setOffset(0);
  };

  const confirmProductSelection = () => {
    if (!pendingProduct) return;
    const unit = resolveSelectedUnit(pendingProduct.item, pendingProduct.item);
    rows.patchRow(pendingProduct.rowId, {
      bookVariantId: Number(pendingProduct.item.id),
      barcode: String(pendingProduct.item.barcode ?? ''),
      title: String(pendingProduct.item.title ?? ''),
      unit,
      stock: String(pendingProduct.item.currentStock ?? 0),
      batch: vt(),
      incomingPriceManual: false,
      wholesalePriceManual: false,
      salePriceManual: false,
      retailPriceManual: false,
    });
    setPendingProduct(null);
  };

  const userLabel = useMemo(() => {
    const fullName = [authUser?.name?.trim(), authUser?.surname?.trim()].filter(Boolean).join(' ');
    return fullName || authUser?.username || '-';
  }, [authUser?.name, authUser?.surname, authUser?.username]);

  const paymentNumeric = Math.max(0, Oe(paymentAmount));
  const debtTotal = Math.max(0, rows.totals.supplierTotal - paymentNumeric);

  return {
    isEditMode,
    loadingInitial,
    loadError,
    userLabel,
    currency,
    setCurrency,
    usdRate,
    setUsdRate,
    receivedAt,
    setReceivedAt,
    extraCost,
    setExtraCost,
    paymentAmount,
    setPaymentAmount,
    dueDate,
    setDueDate,
    notes,
    setNotes,
    suppliers,
    rows,
    productSearch,
    pendingProduct,
    productDetails,
    submit,
    paymentNumeric,
    debtTotal,
    showSupplierError: submit.saveAttempted && !suppliers.supplierId,
    showUsdRateError: submit.saveAttempted && currency === 'USD' && !usdRate.trim(),
    showDueDateError: submit.saveAttempted && Math.abs(rows.totals.supplierTotal - Oe(paymentAmount)) > 0.000001 && !dueDate,
    showLinesError: submit.saveAttempted && !rows.totals.hasSelectedLines,
    openProductSearch,
    selectProductFromSearch,
    confirmProductSelection,
    closeProductConfirm: () => setPendingProduct(null),
    normalizeQuantity: ht,
    normalizeMoney: (value: string) => J(value, currency),
    makeBatchPlaceholder: (rowId: number) => Me(receivedAt, rowId),
    onExtraCostInput: (value: string) => {
      const normalized = J(value, currency);
      setExtraCost(normalized);
      rows.setRowsWithRecalc(rows.rows.map((row) => ({ ...row })));
    },
    onPaymentInput: (value: string) => setPaymentAmount(J(value, currency)),
    onSupplierSearchOpen: () => {
      suppliers.setSearchMode('name');
      suppliers.setSearchQuery(suppliers.supplierName);
      suppliers.setSearchOpen(true);
    },
    onSupplierCreateOpen: () => {
      suppliers.setSearchOpen(false);
      suppliers.setCreateOpen(true);
    },
    onSupplierCreatePhoneChange: (name: 'telephone' | 'telephone2', value: string) => {
      suppliers.setCreateErrors((prev) => ({ ...prev, [name]: '' }));
      suppliers.setDraft((prev) => ({ ...prev, [name]: suppliers.formatPhoneDraft(value) }));
    },
    onSave: () => void submit.save(),
    onBack: () => window.history.back(),
    retryLoad: () => {
      if (!isEditMode) return;
      setLoadError(null);
      setLoadingInitial(true);
      setEditReloadToken((prev) => prev + 1);
    },
  };
}
