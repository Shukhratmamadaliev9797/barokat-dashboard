import { useEffect, type MutableRefObject } from 'react';
import { buildPosApiUrl } from '../services';
import {
  formatPartyPaymentInput,
  normalizeSearchCode,
  normalizeSearchText,
  toNumber,
} from '../utils';
import type { PosCatalogItem, PosSearchVariantResponse, SearchMode, SearchStatus } from '../types';

type Params = {
  currencyMode: 'USD' | 'UZS';
  partyPaymentAmountInput: string;
  setPartyPaymentAmountInput: (value: string) => void;
  isSearchModalOpen: boolean;
  normalizedSearch: string;
  searchMode: SearchMode;
  latestSearchRequestRef: MutableRefObject<number>;
  setSearchStatus: (value: SearchStatus) => void;
  setRecommendations: (value: PosCatalogItem[]) => void;
  setSearchHasMore: (value: boolean) => void;
};

export function useSalesWindowSearchEffects({
  currencyMode,
  partyPaymentAmountInput,
  setPartyPaymentAmountInput,
  isSearchModalOpen,
  normalizedSearch,
  searchMode,
  latestSearchRequestRef,
  setSearchStatus,
  setRecommendations,
  setSearchHasMore,
}: Params) {
  useEffect(() => {
    if (!partyPaymentAmountInput) return;
    const formatted = formatPartyPaymentInput(partyPaymentAmountInput, currencyMode);
    if (formatted !== partyPaymentAmountInput) {
      setPartyPaymentAmountInput(formatted);
    }
  }, [currencyMode, partyPaymentAmountInput, setPartyPaymentAmountInput]);

  useEffect(() => {
    if (!isSearchModalOpen) {
      setSearchStatus('idle');
      setSearchHasMore(false);
      return;
    }
    const query = normalizedSearch;
    const controller = new AbortController();
    const requestId = latestSearchRequestRef.current + 1;
    latestSearchRequestRef.current = requestId;
    const timer = window.setTimeout(async () => {
      setSearchStatus('loading');
      try {
        const pageSize = 50;
        const url = buildPosApiUrl(
          `/pos/search-variants?limit=${pageSize}&currency=${currencyMode}&priceTier=sale${query ? `&q=${encodeURIComponent(query)}` : ''}`,
        );
        const response = await fetch(url, {
          credentials: 'include',
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (latestSearchRequestRef.current !== requestId) return;
        if (!response.ok) {
          setSearchStatus('error');
          return;
        }
        const payload = (await response.json().catch(() => [])) as PosSearchVariantResponse[];
        const mapped = (Array.isArray(payload) ? payload : [])
          .map((item) => {
            const stock = Math.max(0, Number(item.currentStock ?? 0));
            const productName = String(item.title ?? '').trim() || String(item.code ?? '').trim();
            const unit = String(item.unit ?? '').trim() || 'dona';
            const wholesalePrice = toNumber(item.wholesalePrice);
            const salePrice = toNumber(item.salePrice);
            const retailPrice = toNumber(item.retailPrice);
            const selectedPrice = toNumber(item.selectedPrice);
            const basePrice = selectedPrice || salePrice || retailPrice || wholesalePrice;
            const serial = String(item.barcode ?? '').trim() || `PR-${String(item.id)}`;
            const code = String(item.code ?? '').trim() || serial;
            return {
              variantId: Number(item.id),
              bookId: Number(item.bookId),
              code,
              productName,
              unit,
              price: basePrice,
              wholesalePrice: wholesalePrice || basePrice,
              salePrice: salePrice || basePrice,
              retailPrice: retailPrice || basePrice,
              totalStock: stock,
              serial,
              itemType: item.itemType === 'book' || item.itemType === 'product' ? item.itemType : undefined,
              variantText: String(item.variantText ?? '').trim() || undefined,
            } as PosCatalogItem;
          })
          .filter((item) => item.variantId > 0 && item.totalStock > 0)
          .filter((item) => {
            if (!query) return true;
            if (searchMode === 'name') {
              const normalizedTextQuery = normalizeSearchText(query);
              const normalizedCodeQuery = normalizeSearchCode(query);
              return (
                normalizeSearchText(item.productName).includes(normalizedTextQuery) ||
                normalizeSearchCode(item.code).includes(normalizedCodeQuery)
              );
            }
            if (searchMode === 'qrcode') {
              return normalizeSearchCode(item.serial).includes(normalizeSearchCode(query));
            }
            return normalizeSearchCode(item.code).includes(normalizeSearchCode(query));
          });
        if (latestSearchRequestRef.current !== requestId) return;
        setRecommendations(mapped);
        setSearchHasMore(false);
        setSearchStatus('success');
      } catch (error) {
        if ((error as Error).name !== 'AbortError' && latestSearchRequestRef.current === requestId) {
          setSearchStatus('error');
        }
      }
    }, 220);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [
    normalizedSearch,
    currencyMode,
    isSearchModalOpen,
    searchMode,
    latestSearchRequestRef,
    setRecommendations,
    setSearchHasMore,
    setSearchStatus,
  ]);
}
