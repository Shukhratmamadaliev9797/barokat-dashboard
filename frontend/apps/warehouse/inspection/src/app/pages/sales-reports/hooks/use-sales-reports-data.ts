import { useEffect, useMemo, useState } from 'react';
import type { CashbookApiResponse, CashbookApiRow, SalesReportsState } from '../types';
import {
  formatDateTime,
  formatDateYmd,
  gatewayApiBase,
  getCashFlowAsosFromNotes,
  getDocumentLabel,
  getOperationLabel,
} from '../utils';

export function useSalesReportsData(): SalesReportsState {
  const [dateFrom, setDateFrom] = useState(() => {
    const now = new Date();
    const from = new Date(now);
    from.setDate(now.getDate() - 7);
    return formatDateYmd(from);
  });
  const [dateTo, setDateTo] = useState(() => formatDateYmd(new Date()));
  const [rows, setRows] = useState<CashbookApiRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams({
          page: '1',
          limit: '200',
          ...(dateFrom ? { dateFrom } : {}),
          ...(dateTo ? { dateTo } : {}),
        });
        const response = await fetch(`${gatewayApiBase()}/reports/cashbook?${params.toString()}`, {
          credentials: 'include',
        });
        if (!response.ok) throw new Error('Kassa kitobi maʼlumoti yuklanmadi');
        const payload = (await response.json().catch(() => ({}))) as CashbookApiResponse;
        if (cancelled) return;
        setRows(Array.isArray(payload.results) ? payload.results : []);
      } catch {
        if (!cancelled) {
          setRows([]);
          setError("Kassa kitobi ma'lumotini yuklab bo'lmadi");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [dateFrom, dateTo]);

  const tableRows = useMemo(() => {
    const excludedReferenceTypes = new Set([
      'supplier_return',
      'supplier_discount',
      'customer_refund',
      'branch_replenishment',
      'branch_warehouse_transfer',
      'branch_payment_reversal',
    ]);

    const sorted = [...rows]
      .filter(
        (row) =>
          !excludedReferenceTypes.has(String(row.referenceType ?? '').toLowerCase()),
      )
      .filter((row) => {
        const normalizedRef = String(row.referenceType ?? '').toLowerCase();
        const normalizedType = String(row.type ?? '').toUpperCase();
        const isSaleRef = normalizedRef === 'sale' || normalizedRef === 'retail_sale';
        const isDebtBaseSaleRow = isSaleRef && normalizedType === 'SALE';
        return !isDebtBaseSaleRow;
      })
      .sort((a, b) => {
      const aTime = new Date(a.transactionDate).getTime();
      const bTime = new Date(b.transactionDate).getTime();
      if (aTime !== bTime) return aTime - bTime;
      return Number(a.id) - Number(b.id);
    });

    return sorted.map((row) => {
      const amount = Number(row.amount ?? 0);
      const normalizedDirection = String(row.direction ?? '').toUpperCase();
      const normalizedRef = String(row.referenceType ?? '').toLowerCase();
      const isCustomerPayment = normalizedRef === 'customer_payment';
      const isCustomerRefund = normalizedRef === 'customer_refund';
      const isSaleRef = normalizedRef === 'sale' || normalizedRef === 'retail_sale';
      const isSaleReturnRef = normalizedRef === 'sale_return';
      const isSalePaymentRow =
        isSaleRef && String(row.type ?? '').toUpperCase() === 'ADJUSTMENT';
      const isBranchPayment = normalizedRef === 'branch_payment';
      const isBranchPaymentReversal = normalizedRef === 'branch_payment_reversal';
      const isPurchaseReceiptCashOut =
        (normalizedRef === 'purchase_receipt' || normalizedRef === 'kirim_document') &&
        String(row.type ?? '').toUpperCase() === 'SUPPLIER_PAYMENT';
      const isIn = isCustomerPayment
        ? true
        : isCustomerRefund
          ? false
        : isSalePaymentRow
          ? normalizedDirection === 'CREDIT'
          : isSaleReturnRef
            ? normalizedDirection === 'CREDIT'
          : isBranchPayment
            ? true
            : isBranchPaymentReversal
              ? false
          : isPurchaseReceiptCashOut
            ? false
            : normalizedDirection === 'DEBIT';
      const operation = getOperationLabel(
        row.type,
        row.referenceType,
        row.direction,
        row.notes,
        row.ownerType ?? null,
      );
      const partyName = String(row.partyName ?? '').trim();
      const isCashFlowOperation =
        operation === 'Kassa kirim' || operation === 'Kassa chiqim';
      const partyFallback =
        operation === 'Mahsulotlar savdosi'
          ? 'Chakana savdo'
          : operation === 'Mahsulot qaytarish'
            ? 'Chakana qaytarish'
            : '-';
      const party = isCashFlowOperation
        ? String(row.cashFlowAction ?? '').trim() || getCashFlowAsosFromNotes(row.notes)
        : partyName || partyFallback;
      return {
        id: row.id,
        document: `${getDocumentLabel(row)} · ${formatDateTime(row.transactionDate)}`,
        party,
        description: String(row.notes ?? '').trim() || '-',
        amountIn: isIn ? amount : 0,
        amountOut: isIn ? 0 : amount,
      };
    });
  }, [rows]);

  const totals = useMemo(() => {
    const totalIn = tableRows.reduce((sum, row) => sum + row.amountIn, 0);
    const totalOut = tableRows.reduce((sum, row) => sum + row.amountOut, 0);
    const closingBalance = totalIn - totalOut;
    return { totalIn, totalOut, closingBalance };
  }, [tableRows]);

  return {
    dateFrom,
    dateTo,
    loading,
    error,
    tableRows,
    totals,
    setDateFrom,
    setDateTo,
  };
}
