import { useCallback } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { distributeDiscountAcrossLines, round2 } from '../utils';
import type {
  PosRowItem,
  ReceiptPreviewState,
  ReceiptTemplateResponse,
  SaleDocumentResponse,
} from '../types';

type OpenReceiptInput = {
  title: string;
  documentNumber?: string | null;
  createdAtIso?: string;
  currency: 'UZS' | 'USD';
  lines: ReceiptPreviewState['lines'];
  grandTotal: number;
  discountAmount?: number;
  sellerName?: string | null;
  partyName?: string | null;
};

type SaveReceiptHistoryInput = {
  saleId: number;
  documentNumber: string;
  createdAtIso: string;
  currency: 'UZS' | 'USD';
  lines: ReceiptPreviewState['lines'];
  grandTotal: number;
};

type Params = {
  receiptTemplate: ReceiptTemplateResponse | null;
  setReceiptTemplate: (value: ReceiptTemplateResponse | null) => void;
  setReceiptPreview: Dispatch<SetStateAction<ReceiptPreviewState>>;
};

export function useSalesWindowReceiptPreview({
  receiptTemplate,
  setReceiptTemplate,
  setReceiptPreview,
}: Params) {
  const openReceiptPreviewModal = useCallback(
    (input: OpenReceiptInput) => {
      const createdAtIso = input.createdAtIso ?? new Date().toISOString();
      const template = receiptTemplate ?? {
        warehouseId: 1,
        storeName: 'Barakot Book',
        footerText: 'Xaridingiz uchun rahmat!',
        showQr: true,
        showSeller: true,
        showParty: true,
        storePhone: '+998 90 123 45 67',
        storeAddress: 'Toshkent sh., Chilonzor',
        paperSize: '80mm' as const,
        showDateTime: true,
        showDocumentNumber: true,
        showHeaderDivider: true,
        headerAlign: 'center' as const,
        footerAlign: 'center' as const,
        qrPosition: 'bottom' as const,
        updatedAt: createdAtIso,
      };
      setReceiptTemplate(template);
      setReceiptPreview({
        isOpen: true,
        title: input.title,
        documentNumber: input.documentNumber ?? null,
        createdAtIso,
        currency: input.currency,
        sellerName: input.sellerName ?? null,
        partyName: input.partyName ?? null,
        discountAmount: round2(Math.max(0, Number(input.discountAmount ?? 0))),
        lines: input.lines,
        grandTotal: round2(input.grandTotal),
      });
    },
    [receiptTemplate, setReceiptPreview, setReceiptTemplate],
  );

  const buildReceiptFromRows = useCallback((sourceRows: PosRowItem[], discountAmount: number) => {
    const lineDiscounts = distributeDiscountAcrossLines(
      sourceRows,
      round2(Math.max(0, discountAmount)),
    );
    const lines = sourceRows.map((row, index) => {
      const quantity = Math.max(0, Number(row.quantity ?? 0));
      const unitPrice = round2(Number(row.price ?? 0));
      const lineTotal = round2(
        Math.max(0, quantity * unitPrice - Number(lineDiscounts[index] ?? 0)),
      );
      return {
        id: `${row.variantId}-${index}`,
        title: row.productName,
        quantity,
        unitPrice,
        lineTotal,
      };
    });
    const discountTotal = round2(
      lineDiscounts.reduce((sum, value) => sum + Number(value || 0), 0),
    );
    return { lines, discountTotal };
  }, []);

  const buildReceiptLinesFromSale = useCallback(
    (lines: NonNullable<SaleDocumentResponse['lines']>) => {
      const mappedLines = lines.map((line, index) => {
        const quantity = Math.max(0, Number(line.quantity ?? 0));
        const unitPrice = round2(Number(line.unitPrice ?? 0));
        const lineTotal = round2(Number(line.lineTotal ?? quantity * unitPrice));
        return {
          id: line.id ?? `line-${index}`,
          title: String(line.titleSnapshot ?? '').trim() || 'Mahsulot',
          quantity,
          unitPrice,
          lineTotal,
        };
      });
      const discountTotal = round2(
        lines.reduce((sum, line) => sum + Math.max(0, Number(line.lineDiscount ?? 0)), 0),
      );
      return { lines: mappedLines, discountTotal };
    },
    [],
  );

  const saveReceiptToHistoryCache = useCallback((input: SaveReceiptHistoryInput) => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(
      `pos-receipt-${input.saleId}`,
      JSON.stringify({
        saleId: input.saleId,
        documentNumber: input.documentNumber,
        createdAtIso: input.createdAtIso,
        currency: input.currency,
        lines: input.lines,
        grandTotal: round2(input.grandTotal),
      }),
    );
  }, []);

  return {
    openReceiptPreviewModal,
    buildReceiptFromRows,
    buildReceiptLinesFromSale,
    saveReceiptToHistoryCache,
  };
}
