import { ModalLayout } from '@frontend-nx2/ui';
import type {
  SaleDocumentListItemResponse,
  SearchStatus,
} from '../types';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  recentSalesStatus: SearchStatus;
  recentSales: SaleDocumentListItemResponse[];
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  normalizeCurrency: (currency: unknown) => 'UZS' | 'USD';
  formatRecentSaleCreatedAt: (value: string | undefined) => string;
  getSaleProductsCount: (
    item: Pick<SaleDocumentListItemResponse, 'lineCount' | 'lines'>,
  ) => number;
  formatRecentSaleParty: (
    item: Pick<SaleDocumentListItemResponse, 'partyType' | 'partyId'>,
  ) => string;
  formatRecentSaleSeller: (
    item: Pick<SaleDocumentListItemResponse, 'sellerId'>,
  ) => string;
  onOpenRecentSaleDetails: (sale: SaleDocumentListItemResponse) => void;
};

export function SalesWindowRecentSalesModal({
  isOpen,
  onClose,
  recentSalesStatus,
  recentSales,
  formatCurrency,
  normalizeCurrency,
  formatRecentSaleCreatedAt,
  getSaleProductsCount,
  formatRecentSaleParty,
  formatRecentSaleSeller,
  onOpenRecentSaleDetails,
}: Props) {
  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="So'nggi 2 kun savdo tarixi"
      width="75vw"
    >
      <div className="pos-selector-list pos-archive-list-results pos-recent-sales-modal">
        {recentSalesStatus === 'loading' ? (
          <div className="pos-selector-empty">Savdo tarixi yuklanmoqda...</div>
        ) : recentSalesStatus === 'error' ? (
          <div className="pos-selector-empty">Savdo tarixini yuklab bo&apos;lmadi</div>
        ) : recentSales.length > 0 ? (
          <table className="pos-recent-sales-table">
            <thead>
              <tr>
                <th>Sana</th>
                <th>Mahsulotlar soni</th>
                <th>Haridor</th>
                <th>Sotuvchi</th>
                <th>Umumiy miqdor</th>
              </tr>
            </thead>
            <tbody>
              {recentSales.map((item) => (
                <tr
                  key={item.id}
                  className="pos-recent-sales-row"
                  onClick={(event) => {
                    event.stopPropagation();
                    onOpenRecentSaleDetails(item);
                  }}
                >
                  <td>{formatRecentSaleCreatedAt(item.createdAt) || '-'}</td>
                  <td>{getSaleProductsCount(item)}</td>
                  <td>{formatRecentSaleParty(item)}</td>
                  <td>{formatRecentSaleSeller(item)}</td>
                  <td>
                    {formatCurrency(
                      Number(item.grandTotal ?? 0),
                      normalizeCurrency(item.currency),
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="pos-selector-empty">Bugun va kecha uchun savdolar topilmadi</div>
        )}
      </div>
    </ModalLayout>
  );
}
