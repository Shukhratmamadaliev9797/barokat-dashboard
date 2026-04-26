import { useEffect } from 'react';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { requestJson } from '../services';
import type {
  BannerState,
  PosPartyBalanceResponse,
  SaleDocumentListItemResponse,
  SaleDocumentListResponse,
  SearchStatus,
} from '../types';

type Params = {
  isArchiveListModalOpen: boolean;
  isRecentSalesModalOpen: boolean;
  recentSales: SaleDocumentListItemResponse[];
  recentSaleCustomerNames: Record<number, string>;
  setArchiveListStatus: (value: SearchStatus) => void;
  setArchivedSales: (value: SaleDocumentListItemResponse[]) => void;
  setRecentSalesStatus: (value: SearchStatus) => void;
  setRecentSales: (value: SaleDocumentListItemResponse[]) => void;
  setRecentSaleCustomerNames: (
    updater: (prev: Record<number, string>) => Record<number, string>,
  ) => void;
  setBanner: (value: BannerState | null) => void;
};

function mapSaleListResponse(
  payload: SaleDocumentListResponse,
): SaleDocumentListItemResponse[] {
  return (Array.isArray(payload?.results) ? payload.results : [])
    .map((item) => {
      const id = Number(item.id);
      const documentNumber = String(item.documentNumber ?? '').trim();
      if (!Number.isInteger(id) || id <= 0 || !documentNumber) return null;
      return {
        id,
        documentNumber,
        status: String(item.status ?? ''),
        partyType:
          item.partyType === 'customer' ||
          item.partyType === 'supplier' ||
          item.partyType === 'employee'
            ? item.partyType
            : 'none',
        partyId:
          Number.isInteger(Number(item.partyId ?? 0)) && Number(item.partyId ?? 0) > 0
            ? Number(item.partyId)
            : null,
        sellerId:
          Number.isInteger(Number(item.sellerId ?? 0)) && Number(item.sellerId ?? 0) > 0
            ? Number(item.sellerId)
            : null,
        currency: String(item.currency ?? 'UZS'),
        grandTotal: Number(item.grandTotal ?? 0),
        lineCount: Math.max(0, Math.floor(Number(item.lineCount ?? 0))),
        createdAt: item.createdAt ? String(item.createdAt) : undefined,
        lines: Array.isArray(item.lines) ? item.lines : [],
      } as SaleDocumentListItemResponse;
    })
    .filter((item): item is SaleDocumentListItemResponse => Boolean(item));
}

export function useSalesWindowArchiveListEffects({
  isArchiveListModalOpen,
  isRecentSalesModalOpen,
  recentSales,
  recentSaleCustomerNames,
  setArchiveListStatus,
  setArchivedSales,
  setRecentSalesStatus,
  setRecentSales,
  setRecentSaleCustomerNames,
  setBanner,
}: Params) {
  useEffect(() => {
    if (!isArchiveListModalOpen) return;
    let cancelled = false;
    const loadArchivedSales = async () => {
      setArchiveListStatus('loading');
      try {
        const payload = await requestJson<SaleDocumentListResponse>(
          '/sale-documents?status=archived&page=1&limit=100',
        );
        if (!cancelled) {
          setArchivedSales(mapSaleListResponse(payload));
          setArchiveListStatus('success');
        }
      } catch (error) {
        if (!cancelled) {
          setArchivedSales([]);
          setArchiveListStatus('error');
          setBanner({
            tone: 'error',
            text: `Arxiv hujjatlari olinmadi: ${toUserSafeError((error as Error)?.message ?? error, "Arxiv ma'lumotlarini olib bo'lmadi.")}`,
          });
        }
      }
    };
    void loadArchivedSales();
    return () => {
      cancelled = true;
    };
  }, [isArchiveListModalOpen]);

  useEffect(() => {
    if (!isRecentSalesModalOpen) return;
    let cancelled = false;
    const loadRecentSales = async () => {
      setRecentSalesStatus('loading');
      try {
        const payload = await requestJson<SaleDocumentListResponse>(
          '/sale-documents?page=1&limit=100',
        );
        if (cancelled) return;
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        const startOfYesterday = new Date(startOfToday);
        startOfYesterday.setDate(startOfYesterday.getDate() - 1);
        const filtered = mapSaleListResponse(payload).filter((item) => {
          const status = String(item.status ?? '').toLowerCase();
          if (status !== 'confirmed' && status !== 'returned_partial') return false;
          if (!item.createdAt) return false;
          const createdAt = new Date(item.createdAt);
          return !Number.isNaN(createdAt.getTime()) && createdAt >= startOfYesterday;
        });
        setRecentSales(filtered);
        setRecentSalesStatus('success');
      } catch (error) {
        if (!cancelled) {
          setRecentSales([]);
          setRecentSalesStatus('error');
          setBanner({
            tone: 'error',
            text: `Savdo tarixini olishda xato: ${toUserSafeError((error as Error)?.message ?? error, "Savdo tarixini olib bo'lmadi.")}`,
          });
        }
      }
    };
    void loadRecentSales();
    return () => {
      cancelled = true;
    };
  }, [isRecentSalesModalOpen]);

  useEffect(() => {
    if (!isRecentSalesModalOpen || recentSales.length === 0) return;
    const missingCustomerIds = [
      ...new Set(
        recentSales
          .filter((item) => item.partyType === 'customer' && Number(item.partyId ?? 0) > 0)
          .map((item) => Number(item.partyId ?? 0))
          .filter((id) => Number.isInteger(id) && id > 0 && !recentSaleCustomerNames[id]),
      ),
    ];
    if (missingCustomerIds.length === 0) return;
    let cancelled = false;
    void (async () => {
      const entries = await Promise.all(
        missingCustomerIds.map(async (id) => {
          try {
            const payload = await requestJson<PosPartyBalanceResponse>(
              `/pos/party-balance?partyType=customer&partyId=${id}`,
            );
            return [id, String(payload?.partyName ?? '').trim() || '-'] as const;
          } catch {
            return [id, '-'] as const;
          }
        }),
      );
      if (!cancelled) {
        setRecentSaleCustomerNames((prev) => {
          const next = { ...prev };
          for (const [id, name] of entries) next[id] = name;
          return next;
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isRecentSalesModalOpen, recentSales, recentSaleCustomerNames]);
}

