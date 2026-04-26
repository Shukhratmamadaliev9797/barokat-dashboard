import { useEffect } from 'react';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { requestSaleDocumentDetailsWithFallback } from '../services';
import { mapArchivedSaleLines } from '../utils';
import type {
  ArchivedSaleDetailsState,
  SaleDocumentArchiveDetailsResponse,
  SaleDocumentListItemResponse,
} from '../types';

type Params = {
  isArchiveListModalOpen: boolean;
  archivedSales: SaleDocumentListItemResponse[];
  archivedSaleDetails: Record<number, ArchivedSaleDetailsState>;
  setArchivedSaleDetails: (
    updater: (
      prev: Record<number, ArchivedSaleDetailsState>,
    ) => Record<number, ArchivedSaleDetailsState>,
  ) => void;
};

export function useSalesWindowArchiveDetailsEffect({
  isArchiveListModalOpen,
  archivedSales,
  archivedSaleDetails,
  setArchivedSaleDetails,
}: Params) {
  useEffect(() => {
    if (!isArchiveListModalOpen || archivedSales.length === 0) return;
    const missingIds = archivedSales.map((item) => item.id).filter((id) => !archivedSaleDetails[id]);
    if (missingIds.length === 0) return;
    setArchivedSaleDetails((prev) => {
      const next = { ...prev };
      for (const id of missingIds) next[id] = { isLoading: true, error: null, lines: [] };
      return next;
    });
    let cancelled = false;
    const controllers: AbortController[] = [];
    const timeoutIds: number[] = [];
    void (async () => {
      for (const id of missingIds) {
        if (cancelled) return;
        const controller = new AbortController();
        controllers.push(controller);
        const timeoutId = window.setTimeout(() => controller.abort(), 10000);
        timeoutIds.push(timeoutId);
        try {
          const detail =
            await requestSaleDocumentDetailsWithFallback<SaleDocumentArchiveDetailsResponse>(
              id,
              { signal: controller.signal },
            );
          if (!cancelled) {
            setArchivedSaleDetails((prev) => ({
              ...prev,
              [id]: { isLoading: false, error: null, lines: mapArchivedSaleLines(detail.lines) },
            }));
          }
        } catch (error) {
          if (!cancelled) {
            const normalizedError =
              (error as Error)?.name === 'AbortError'
                ? 'Mahsulotlar ro`yxatini olish vaqti tugadi'
                : toUserSafeError(
                    (error as Error)?.message ?? error,
                    "Mahsulotlar ro'yxatini olib bo'lmadi.",
                  );
            setArchivedSaleDetails((prev) => ({
              ...prev,
              [id]: { isLoading: false, error: normalizedError, lines: [] },
            }));
          }
        } finally {
          window.clearTimeout(timeoutId);
        }
      }
    })();
    return () => {
      cancelled = true;
      controllers.forEach((controller) => controller.abort());
      timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, [isArchiveListModalOpen, archivedSales, archivedSaleDetails, setArchivedSaleDetails]);
}

