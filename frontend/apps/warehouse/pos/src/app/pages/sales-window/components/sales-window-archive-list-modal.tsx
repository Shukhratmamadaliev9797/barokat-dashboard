import type {
  ArchivedSaleDetailsState,
  ArchivedSaleLine,
  ArchivedSaleRef,
  SaleDocumentListItemResponse,
  SearchStatus,
} from '../types';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  archiveListStatus: SearchStatus;
  archivedSales: SaleDocumentListItemResponse[];
  archivedSaleDetails: Record<number, ArchivedSaleDetailsState>;
  lastArchivedSaleId: number | null;
  isArchiveActionLoading: boolean;
  mapArchivedSaleLines: (
    lines: SaleDocumentListItemResponse['lines'] | undefined,
  ) => ArchivedSaleLine[];
  buildArchiveCardTitle: (
    documentNumber: string | undefined,
    index: number,
  ) => string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  normalizeCurrency: (currency: unknown) => 'UZS' | 'USD';
  onUnarchiveSale: (archiveRef: ArchivedSaleRef) => Promise<void>;
};

export function SalesWindowArchiveListModal({
  isOpen,
  onClose,
  archiveListStatus,
  archivedSales,
  archivedSaleDetails,
  lastArchivedSaleId,
  isArchiveActionLoading,
  mapArchivedSaleLines,
  buildArchiveCardTitle,
  formatCurrency,
  normalizeCurrency,
  onUnarchiveSale,
}: Props) {
  if (!isOpen) return null;

  return (
    <div className="pos-modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="pos-modal pos-archive-list-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Arxiv hujjatlari ro'yxati"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pos-modal-title-row">
          <h3 className="pos-modal-title">Arxiv hujjatlari</h3>
          <button
            type="button"
            className="pos-modal-close-btn"
            onClick={onClose}
            aria-label="Modalni yopish"
          >
            ×
          </button>
        </div>
        <div className="pos-selector-list pos-archive-list-results">
          {archiveListStatus === 'loading' ? (
            <div className="pos-selector-empty">Arxiv hujjatlari yuklanmoqda...</div>
          ) : archiveListStatus === 'error' ? (
            <div className="pos-selector-empty">Arxiv hujjatlari yuklanmadi</div>
          ) : archivedSales.length > 0 ? (
            archivedSales.map((item, index) => {
              const details = archivedSaleDetails[item.id];
              const fallbackLines = mapArchivedSaleLines(item.lines);
              const resolvedLines = details?.lines?.length
                ? details.lines
                : fallbackLines;
              const archiveRef: ArchivedSaleRef = {
                id: item.id,
                documentNumber: item.documentNumber,
              };
              const cardTitle = buildArchiveCardTitle(item.documentNumber, index);
              const isDisabled = isArchiveActionLoading;
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={isDisabled ? -1 : 0}
                  className={`pos-selector-item ${lastArchivedSaleId === item.id ? 'is-active' : ''} ${isDisabled ? 'is-disabled' : ''}`}
                  onClick={() => !isDisabled && void onUnarchiveSale(archiveRef)}
                  onKeyDown={(event) => {
                    if (isDisabled) return;
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      void onUnarchiveSale(archiveRef);
                    }
                  }}
                >
                  <span className="pos-selector-title">{cardTitle}</span>
                  <div className="pos-archive-lines-wrap">
                    {details?.isLoading && resolvedLines.length === 0 ? (
                      <div className="pos-archive-lines-state">Mahsulotlar yuklanmoqda...</div>
                    ) : details?.error ? (
                      <div className="pos-archive-lines-state is-error">{details.error}</div>
                    ) : resolvedLines.length > 0 ? (
                      <table className="pos-archive-lines-table">
                        <thead>
                          <tr>
                            <th>Mahsulot</th>
                            <th>Miqdor</th>
                            <th>Narx</th>
                          </tr>
                        </thead>
                        <tbody>
                          {resolvedLines.map((line, lineIndex) => (
                            <tr key={`${item.id}-${lineIndex}-${line.title}`}>
                              <td>{line.title}</td>
                              <td>{line.quantity}</td>
                              <td>
                                {formatCurrency(
                                  line.lineTotal > 0
                                    ? line.lineTotal
                                    : line.unitPrice * line.quantity,
                                  normalizeCurrency(item.currency),
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="pos-archive-lines-state">Mahsulotlar ro'yxati topilmadi</div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="pos-selector-empty">Arxivlangan hujjatlar topilmadi</div>
          )}
        </div>
      </div>
    </div>
  );
}

