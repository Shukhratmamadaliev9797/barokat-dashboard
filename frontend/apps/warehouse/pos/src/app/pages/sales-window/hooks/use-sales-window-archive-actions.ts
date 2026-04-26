import { useCallback } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { requestJson } from '../services';
import type {
  ArchivedSaleRef,
  BannerState,
  PosCatalogItem,
  PosRowItem,
  SaleDocumentResponse,
} from '../types';

type Params = {
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
  setIsArchiveActionLoading: (value: boolean) => void;
  setBanner: (value: BannerState | null) => void;
  buildSaleDocumentPayload: (options: { requirePaymentSelection: boolean }) => unknown;
  noteText: string;
  setLastArchivedSale: (value: ArchivedSaleRef | null) => void;
  resetCart: () => void;
  setCheckMode: (value: 'check' | 'no-check' | null) => void;
  setPaymentMode: (value: 'cash' | 'terminal' | null) => void;
  mapArchivedLineToRow: (
    line: NonNullable<SaleDocumentResponse['lines']>[number],
  ) => PosRowItem;
  clearReturnMode: () => void;
  setSearch: (value: string) => void;
  setRecommendations: Dispatch<SetStateAction<PosCatalogItem[]>>;
  setAppliedDiscount: (
    value:
      | {
          mode: 'percent' | 'amount';
          value: number;
        }
      | null,
  ) => void;
  setRows: Dispatch<SetStateAction<PosRowItem[]>>;
  setIsArchiveListModalOpen: (value: boolean) => void;
};

export function useSalesWindowArchiveActions({
  isSavingSale,
  isArchiveActionLoading,
  setIsArchiveActionLoading,
  setBanner,
  buildSaleDocumentPayload,
  noteText,
  setLastArchivedSale,
  resetCart,
  setCheckMode,
  setPaymentMode,
  mapArchivedLineToRow,
  clearReturnMode,
  setSearch,
  setRecommendations,
  setAppliedDiscount,
  setRows,
  setIsArchiveListModalOpen,
}: Params) {
  const handleArchiveSale = useCallback(async () => {
    if (isSavingSale || isArchiveActionLoading) return;
    const payload = buildSaleDocumentPayload({ requirePaymentSelection: false });
    if (!payload) return;
    setIsArchiveActionLoading(true);
    setBanner({ tone: 'info', text: 'Savdo draft yaratilmoqda...' });
    try {
      const created = await requestJson<SaleDocumentResponse>('/sale-documents', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      const archived = await requestJson<SaleDocumentResponse>(
        `/sale-documents/${created.id}/archive`,
        { method: 'POST', body: JSON.stringify({ note: noteText.trim() || undefined }) },
      );
      setLastArchivedSale({ id: archived.id, documentNumber: archived.documentNumber });
      resetCart();
      setCheckMode(null);
      setPaymentMode(null);
      setBanner({ tone: 'success', text: `Hujjat arxivlandi: #${archived.documentNumber}` });
    } catch (error) {
      setBanner({
        tone: 'error',
        text: `Arxivlashda xato: ${toUserSafeError((error as Error)?.message ?? error, "Arxivlashni bajarib bo'lmadi.")}`,
      });
    } finally {
      setIsArchiveActionLoading(false);
    }
  }, [
    buildSaleDocumentPayload,
    isArchiveActionLoading,
    isSavingSale,
    noteText,
    resetCart,
    setBanner,
    setCheckMode,
    setIsArchiveActionLoading,
    setLastArchivedSale,
    setPaymentMode,
  ]);

  const handleUnarchiveSale = useCallback(
    async (target: ArchivedSaleRef) => {
      if (isSavingSale || isArchiveActionLoading) return;
      setIsArchiveActionLoading(true);
      setBanner({
        tone: 'info',
        text: `Hujjat arxivdan chiqarilmoqda: #${target.documentNumber}`,
      });
      try {
        const unarchived = await requestJson<SaleDocumentResponse>(
          `/sale-documents/${target.id}/unarchive`,
          { method: 'POST', body: JSON.stringify({ refreshPrices: true }) },
        );
        setRows((unarchived.lines ?? []).map(mapArchivedLineToRow));
        clearReturnMode();
        setSearch('');
        setRecommendations([]);
        setAppliedDiscount(null);
        setCheckMode(
          unarchived.receiptMode === 'check'
            ? 'check'
            : unarchived.receiptMode === 'no_check'
              ? 'no-check'
              : null,
        );
        setPaymentMode(
          unarchived.paymentChannel === 'cash' || unarchived.paymentChannel === 'terminal'
            ? unarchived.paymentChannel
            : null,
        );
        setLastArchivedSale(null);
        setIsArchiveListModalOpen(false);
        setBanner({
          tone: 'success',
          text: `Hujjat arxivdan chiqarildi: #${unarchived.documentNumber}`,
        });
      } catch (error) {
        setBanner({
          tone: 'error',
          text: `Arxivdan chiqarishda xato: ${toUserSafeError((error as Error)?.message ?? error, "Arxivdan chiqarishni bajarib bo'lmadi.")}`,
        });
      } finally {
        setIsArchiveActionLoading(false);
      }
    },
    [
      clearReturnMode,
      isArchiveActionLoading,
      isSavingSale,
      mapArchivedLineToRow,
      setAppliedDiscount,
      setBanner,
      setCheckMode,
      setIsArchiveActionLoading,
      setIsArchiveListModalOpen,
      setLastArchivedSale,
      setPaymentMode,
      setRecommendations,
      setRows,
      setSearch,
    ],
  );

  return { handleArchiveSale, handleUnarchiveSale };
}
