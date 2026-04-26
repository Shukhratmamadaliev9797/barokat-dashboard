import { SupplierPaymentModal } from './supplier-payment-modal';
import { CustomerPaymentModal } from './customer-payment-modal';
import { ReceiptPrintModal } from './receipt-print-modal';
import { SalesWindowArchiveListModal } from './sales-window-archive-list-modal';
import { SalesWindowRecentSalesModal } from './sales-window-recent-sales-modal';
import type { Dispatch, SetStateAction } from 'react';
import { ArchiveConfirmModal } from '@frontend-nx2/ui';
import type {
  ArchivedSaleDetailsState,
  ArchivedSaleRef,
  BannerState,
  ReceiptPreviewState,
  ReceiptTemplateResponse,
  SaleDocumentListItemResponse,
  SellerOption,
} from '../types';

type Props = {
  isSupplierPaymentModalOpen: boolean;
  isCustomerPaymentModalOpen: boolean;
  selectedSeller: SellerOption | null;
  setBanner: (value: BannerState | null) => void;
  onCloseSupplierPaymentModal: () => void;
  onCloseCustomerPaymentModal: () => void;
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
  onOpenRecentSale: (sale: SaleDocumentListItemResponse) => void;
  isClearConfirmModalOpen: boolean;
  onCloseClearConfirmModal: () => void;
  onConfirmClearCart: () => void;
};

export function SalesWindowPageUtilityModals({
  isSupplierPaymentModalOpen,
  isCustomerPaymentModalOpen,
  selectedSeller,
  setBanner,
  onCloseSupplierPaymentModal,
  onCloseCustomerPaymentModal,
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
  onOpenRecentSale,
  isClearConfirmModalOpen,
  onCloseClearConfirmModal,
  onConfirmClearCart,
}: Props) {
  return (
    <>
      <SupplierPaymentModal
        isOpen={isSupplierPaymentModalOpen}
        currentUserName={selectedSeller?.displayName ?? selectedSeller?.username ?? '-'}
        onClose={onCloseSupplierPaymentModal}
        onSaved={() => setBanner({ tone: 'success', text: "Ta'minotchiga to'lov saqlandi." })}
      />
      <CustomerPaymentModal
        isOpen={isCustomerPaymentModalOpen}
        currentUserName={selectedSeller?.displayName ?? selectedSeller?.username ?? '-'}
        onClose={onCloseCustomerPaymentModal}
        onSaved={() => setBanner({ tone: 'success', text: "Xaridor to'lovi saqlandi." })}
      />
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
        onOpenRecentSale={onOpenRecentSale}
      />
      <ArchiveConfirmModal
        isOpen={isClearConfirmModalOpen}
        status="warning"
        title="Savatni tozalash"
        message="Savatdagi barcha mahsulotlar o'chiriladi. Davom etasizmi?"
        confirmLabel="Tozalash"
        cancelLabel="Bekor qilish"
        loadingLabel="Tozalanmoqda..."
        onClose={onCloseClearConfirmModal}
        onConfirm={onConfirmClearCart}
      />
    </>
  );
}
