import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchLinkedReturnLines,
  fetchSalesHistoryDetail,
  requestPartyDetails,
} from '../services/sales-history-details.api';
import type {
  PartyDetails,
  ReceiptCachePayload,
  ReceiptPreviewLine,
  SaleDocumentDetails,
  SaleReturnLineItem,
} from '../types/sales-history-details.types';
import {
  normalizeReceiptCurrency,
  buildSaleBreakdown,
  resolveFromRecord,
  resolveSellerName,
  toReceiptLines,
} from '../utils/sales-history-details.utils';

export function useSalesHistoryDetailsPage(saleId: number) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SaleDocumentDetails | null>(null);
  const [partyDetails, setPartyDetails] = useState<PartyDetails | null>(null);
  const [linkedReturnLines, setLinkedReturnLines] = useState<SaleReturnLineItem[]>([]);

  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [receiptLines, setReceiptLines] = useState<ReceiptPreviewLine[]>([]);
  const [receiptGrandTotal, setReceiptGrandTotal] = useState(0);
  const [receiptCurrency, setReceiptCurrency] = useState<'UZS' | 'USD'>('UZS');
  const [receiptCreatedAt, setReceiptCreatedAt] = useState<string | undefined>();

  const loadDetails = useCallback(async (): Promise<boolean> => {
    try {
      if (!Number.isInteger(saleId) || saleId <= 0) {
        setError('Savdo ID noto`g`ri');
        setLoading(false);
        return false;
      }
      setLoading(true);
      setError(null);
      const [response, linkedLines] = await Promise.all([
        fetchSalesHistoryDetail(saleId),
        fetchLinkedReturnLines(saleId),
      ]);
      setData(response);
      setLinkedReturnLines(linkedLines);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Savdo detali yuklanmadi');
      return false;
    } finally {
      setLoading(false);
    }
  }, [saleId]);

  useEffect(() => {
    void loadDetails();
  }, [loadDetails]);

  useEffect(() => {
    let cancelled = false;
    const loadParty = async () => {
      if (!data || data.partyType === 'none') {
        if (!cancelled) setPartyDetails(null);
        return;
      }
      const partyId = Number(data.partyId ?? 0);
      if (!Number.isInteger(partyId) || partyId <= 0) {
        if (!cancelled) setPartyDetails(null);
        return;
      }
      const details = await requestPartyDetails(data.partyType, partyId);
      if (!cancelled) setPartyDetails(details);
    };
    void loadParty();
    return () => {
      cancelled = true;
    };
  }, [data?.partyType, data?.partyId]);

  const partyName = data
    ? (partyDetails?.name ??
      resolveFromRecord(data, [
        'customerName',
        'customerFullName',
        'partyName',
        'clientName',
        'name',
      ]))
    : '-';

  const partyPhone = data
    ? (partyDetails?.phone ??
      resolveFromRecord(data, [
        'customerPhone',
        'phone',
        'partyPhone',
        'clientPhone',
        'telephone',
      ]))
    : '-';

  const hasPartyInfo = Boolean(
    data && (data.partyType !== 'none' || partyName !== '-' || partyPhone !== '-'),
  );

  const sellerName = data ? resolveSellerName(data) : null;
  const { returnedProductRows, remainingProductRows } = useMemo(
    () => buildSaleBreakdown(data, linkedReturnLines),
    [data, linkedReturnLines],
  );
  const isReturnView = data?.status === 'returned_partial' || data?.status === 'returned_full';

  const openReceipt = () => {
    if (!data) return;
    const fallbackLines = toReceiptLines(data.lines ?? []);
    const fallbackCurrency = normalizeReceiptCurrency(data.currency);
    const fallbackCreatedAt = data.createdAt;
    const fallbackGrandTotal = Number(data.grandTotal ?? 0);

    let nextLines = fallbackLines;
    let nextCurrency = fallbackCurrency;
    let nextCreatedAt = fallbackCreatedAt;
    let nextGrandTotal = fallbackGrandTotal;

    if (typeof window !== 'undefined') {
      const cacheKey = `pos-receipt-${data.id}`;
      const raw = window.localStorage.getItem(cacheKey);
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as ReceiptCachePayload;
          if (Array.isArray(parsed.lines) && parsed.lines.length > 0) nextLines = parsed.lines;
          nextCurrency = normalizeReceiptCurrency(parsed.currency ?? nextCurrency);
          nextCreatedAt = String(parsed.createdAtIso ?? nextCreatedAt);
          nextGrandTotal = Number(parsed.grandTotal ?? nextGrandTotal);
        } catch {
          // ignore invalid local cache
        }
      }
    }

    setReceiptLines(nextLines);
    setReceiptCurrency(nextCurrency);
    setReceiptCreatedAt(nextCreatedAt);
    setReceiptGrandTotal(nextGrandTotal);
    setIsReceiptOpen(true);
  };

  return {
    loading,
    error,
    data,
    partyName,
    partyPhone,
    hasPartyInfo,
    sellerName,
    isReceiptOpen,
    setIsReceiptOpen,
    receiptLines,
    receiptGrandTotal,
    receiptCurrency,
    receiptCreatedAt,
    openReceipt,
    reload: loadDetails,
    returnedProductRows,
    remainingProductRows,
    isReturnView,
    isPartialReturn: data?.status === 'returned_partial',
  };
}
