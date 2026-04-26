import { ModalLayout } from '@frontend-nx2/ui';
import type { ArchivedSaleDetailsState, SaleDocumentListItemResponse } from '../types';

type Props = {
  isOpen: boolean;
  sale: SaleDocumentListItemResponse | null;
  details: ArchivedSaleDetailsState;
  isReturningSale: boolean;
  onClose: () => void;
  onReturnSale: (saleId: number) => Promise<void>;
  formatRecentSaleCreatedAt: (value: string | undefined) => string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  normalizeCurrency: (currency: unknown) => 'UZS' | 'USD';
};

export function SalesWindowRecentSaleDetailsModal({
  isOpen,
  sale,
  details,
  isReturningSale,
  onClose,
  onReturnSale,
  formatRecentSaleCreatedAt,
  formatCurrency,
  normalizeCurrency,
}: Props) {
  if (!isOpen || !sale) return null;

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Savdo tafsilotlari"
      width="980px"
    >
      <div className="pos-modal pos-recent-sales-details-modal">
        <div className="pos-selector-subtitle">
          Sana:{formatRecentSaleCreatedAt(sale.createdAt) || 'Sana yo&apos;q'}
        </div>
        <div className="pos-archive-lines-wrap">
          {details.isLoading && details.lines.length === 0 ? (
            <div className="pos-archive-lines-state">Mahsulotlar yuklanmoqda...</div>
          ) : details.error ? (
            <div className="pos-archive-lines-state is-error">{details.error}</div>
          ) : details.lines.length > 0 ? (
            <table className="pos-archive-lines-table">
              <thead>
                <tr>
                  <th>Mahsulot</th>
                  <th>Miqdor</th>
                  <th>Narx</th>
                </tr>
              </thead>
              <tbody>
                {details.lines.map((line, index) => (
                  <tr key={`${sale.id}-${index}-${line.title}`}>
                    <td>{line.title}</td>
                    <td>{line.quantity}</td>
                    <td>
                      {formatCurrency(
                        line.lineTotal > 0
                          ? line.lineTotal
                          : line.unitPrice * line.quantity,
                        normalizeCurrency(sale.currency),
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="pos-archive-lines-state">Mahsulotlar ro&apos;yxati topilmadi</div>
          )}
        </div>
        <div className="pos-modal-overview pos-recent-sales-total">
          <div className="pos-modal-overview-row">
            <span>Umumiy miqdor:</span>
            <strong>
              {formatCurrency(
                Number(sale.grandTotal ?? 0),
                normalizeCurrency(sale.currency),
              )}
            </strong>
          </div>
        </div>
        <div className="pos-modal-actions">
          <button
            type="button"
            className="pos-modal-btn"
            onClick={() => void onReturnSale(sale.id)}
            disabled={details.isLoading || isReturningSale}
          >
            {isReturningSale ? 'Yuklanmoqda...' : 'Qaytarishga yuklash'}
          </button>
        </div>
      </div>
    </ModalLayout>
  );
}
