import { ReceiptPrintModal } from './receipt-print-modal';
import { SalesWindowArchiveListModal } from './sales-window-archive-list-modal';
import { SalesWindowRecentSalesModal } from './sales-window-recent-sales-modal';
import { SalesWindowRecentSaleDetailsModal } from './sales-window-recent-sale-details-modal';
import type { Dispatch, SetStateAction } from 'react';
import type {
  ArchivedSaleDetailsState,
  ArchivedSaleRef,
  ReceiptPreviewState,
  ReceiptTemplateResponse,
  SaleDocumentListItemResponse,
} from '../types';

type Props = {
  receiptPreview: ReceiptPreviewState;
  setReceiptPreview: Dispatch<SetStateAction<ReceiptPreviewState>>;
  receiptTemplate: ReceiptTemplateResponse | null;
  isArchiveListModalOpen: boolean;
  onCloseArchiveListModal: () => void;
  archiveListStatus: 'idle' | 'loading' | 'success' | 'error';
  archivedSales: SaleDocumentListItemResponse[];
  archivedSaleDetails: Record<number, ArchivedSaleDetailsState>;
  lastArchivedSale: ArchivedSaleRef | null;
  isArchiveActionLoading: boolean;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  normalizeCurrency: (value: unknown) => 'UZS' | 'USD';
  onUnarchiveSale: (target: ArchivedSaleRef) => void;
  mapArchivedSaleLines: (
    lines: SaleDocumentListItemResponse['lines'],
  ) => Array<{ id: number; title: string; quantity: number; unitPrice: number; lineTotal: number }>;
  buildArchiveCardTitle: (sale: SaleDocumentListItemResponse) => string;
  isRecentSalesModalOpen: boolean;
  onCloseRecentSalesModal: () => void;
  recentSalesStatus: 'idle' | 'loading' | 'success' | 'error';
  recentSales: SaleDocumentListItemResponse[];
  formatRecentSaleCreatedAt: (input: SaleDocumentListItemResponse['createdAt']) => string;
  getSaleProductsCount: (sale: SaleDocumentListItemResponse) => number;
  formatRecentSaleParty: (sale: Pick<SaleDocumentListItemResponse, 'partyType' | 'partyId'>) => string;
  formatRecentSaleSeller: (sale: Pick<SaleDocumentListItemResponse, 'sellerId'>) => string;
  onOpenRecentSaleDetails: (sale: SaleDocumentListItemResponse) => void;
  isRecentSaleDetailsModalOpen: boolean;
  selectedRecentSale: SaleDocumentListItemResponse | null;
  selectedRecentSaleDetails: ArchivedSaleDetailsState;
  isReturningSale: boolean;
  onCloseRecentSaleDetailsModal: () => void;
  onReturnSale: (saleId: number) => void;
};

export function SalesWindowPageUtilityModals({
  receiptPreview,
  setReceiptPreview,
  receiptTemplate,
  isArchiveListModalOpen,
  onCloseArchiveListModal,
  archiveListStatus,
  archivedSales,
  archivedSaleDetails,
  lastArchivedSale,
  isArchiveActionLoading,
  formatCurrency,
  normalizeCurrency,
  onUnarchiveSale,
  mapArchivedSaleLines,
  buildArchiveCardTitle,
  isRecentSalesModalOpen,
  onCloseRecentSalesModal,
  recentSalesStatus,
  recentSales,
  formatRecentSaleCreatedAt,
  getSaleProductsCount,
  formatRecentSaleParty,
  formatRecentSaleSeller,
  onOpenRecentSaleDetails,
  isRecentSaleDetailsModalOpen,
  selectedRecentSale,
  selectedRecentSaleDetails,
  isReturningSale,
  onCloseRecentSaleDetailsModal,
  onReturnSale,
}: Props) {
  return (
    <>
      <ReceiptPrintModal
        isOpen={receiptPreview.isOpen}
        title={receiptPreview.title}
        storeName={receiptTemplate?.storeName ?? 'Barakot Book'}
        footerText={receiptTemplate?.footerText ?? 'Xaridingiz uchun rahmat!'}
        showQr={receiptTemplate?.showQr ?? true}
        showSeller={receiptTemplate?.showSeller ?? true}
        showParty={receiptTemplate?.showParty ?? true}
        storePhone={receiptTemplate?.storePhone ?? '+998 90 123 45 67'}
        storeAddress={receiptTemplate?.storeAddress ?? 'Toshkent sh., Chilonzor'}
        paperSize={receiptTemplate?.paperSize === '58mm' ? '58mm' : '80mm'}
        showDateTime={receiptTemplate?.showDateTime ?? true}
        showDocumentNumber={receiptTemplate?.showDocumentNumber ?? true}
        showHeaderDivider={receiptTemplate?.showHeaderDivider ?? true}
        headerAlign={receiptTemplate?.headerAlign === 'left' ? 'left' : 'center'}
        footerAlign={receiptTemplate?.footerAlign === 'left' ? 'left' : 'center'}
        qrPosition={receiptTemplate?.qrPosition === 'top' ? 'top' : 'bottom'}
        sellerName={receiptPreview.sellerName ?? null}
        partyName={receiptPreview.partyName ?? null}
        documentNumber={receiptPreview.documentNumber ?? null}
        currency={receiptPreview.currency}
        createdAtIso={receiptPreview.createdAtIso}
        lines={receiptPreview.lines}
        grandTotal={receiptPreview.grandTotal}
        discountAmount={receiptPreview.discountAmount}
        onClose={() => setReceiptPreview((prev) => ({ ...prev, isOpen: false }))}
      />
      <SalesWindowArchiveListModal
        isOpen={isArchiveListModalOpen}
        onClose={onCloseArchiveListModal}
        archiveListStatus={archiveListStatus}
        archivedSales={archivedSales}
        archivedSaleDetails={archivedSaleDetails}
        lastArchivedSaleId={lastArchivedSale?.id ?? null}
        isArchiveActionLoading={isArchiveActionLoading}
        mapArchivedSaleLines={mapArchivedSaleLines}
        buildArchiveCardTitle={buildArchiveCardTitle}
        formatCurrency={formatCurrency}
        normalizeCurrency={normalizeCurrency}
        onUnarchiveSale={onUnarchiveSale}
      />
      <SalesWindowRecentSalesModal
        isOpen={isRecentSalesModalOpen}
        onClose={onCloseRecentSalesModal}
        recentSalesStatus={recentSalesStatus}
        recentSales={recentSales}
        formatCurrency={formatCurrency}
        normalizeCurrency={normalizeCurrency}
        formatRecentSaleCreatedAt={formatRecentSaleCreatedAt}
        getSaleProductsCount={getSaleProductsCount}
        formatRecentSaleParty={formatRecentSaleParty}
        formatRecentSaleSeller={formatRecentSaleSeller}
        onOpenRecentSaleDetails={onOpenRecentSaleDetails}
      />
      <SalesWindowRecentSaleDetailsModal
        isOpen={isRecentSaleDetailsModalOpen}
        sale={selectedRecentSale}
        details={selectedRecentSaleDetails}
        isReturningSale={isReturningSale}
        onClose={onCloseRecentSaleDetailsModal}
        onReturnSale={onReturnSale}
        formatRecentSaleCreatedAt={formatRecentSaleCreatedAt}
        formatCurrency={formatCurrency}
        normalizeCurrency={normalizeCurrency}
      />
    </>
  );
}
