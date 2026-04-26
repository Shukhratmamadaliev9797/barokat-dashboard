import type {
  ArchivedSaleLine,
  SaleDocumentListItemResponse,
  SellerOption,
  SaleDocumentArchiveDetailsResponse,
} from '../types';

export function normalizeSalesCurrency(currency: unknown): 'UZS' | 'USD' {
  return String(currency ?? '').toUpperCase() === 'USD' ? 'USD' : 'UZS';
}

export function mapArchivedSaleLines(
  lines: SaleDocumentArchiveDetailsResponse['lines'] | undefined,
): ArchivedSaleLine[] {
  const normalizedLines = Array.isArray(lines) ? lines : [];
  return normalizedLines
    .map((line) => {
      const quantity = Math.max(0, Number(line.quantity ?? 0));
      if (quantity <= 0) return null;
      const unitPrice = Math.max(0, Number(line.unitPrice ?? 0));
      const lineDiscount = Math.max(0, Number(line.lineDiscount ?? 0));
      const fallbackLineTotal = Math.max(0, unitPrice * quantity - lineDiscount);
      const lineTotal = Math.max(
        0,
        Number.isFinite(Number(line.lineTotal))
          ? Number(line.lineTotal)
          : fallbackLineTotal,
      );
      const title = String(line.titleSnapshot ?? '').trim() || "Noma'lum mahsulot";
      return { title, quantity, unitPrice, lineTotal } as ArchivedSaleLine;
    })
    .filter((line): line is ArchivedSaleLine => Boolean(line));
}

export function buildArchiveCardTitle(
  documentNumber: string | undefined,
  index: number,
): string {
  const normalized = String(documentNumber ?? '').trim();
  if (normalized) return `Arxiv hujjati #${normalized}`;
  return `Arxiv savdosi ${index + 1}`;
}

export function formatRecentSaleCreatedAt(value: string | undefined): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('uz-UZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getSaleProductsCount(
  item: Pick<SaleDocumentListItemResponse, 'lineCount' | 'lines'>,
): number {
  const lineCount = Math.max(0, Math.floor(Number(item.lineCount ?? 0)));
  if (lineCount > 0) return lineCount;
  const lines = Array.isArray(item.lines) ? item.lines : [];
  return lines.filter((line) => Math.max(0, Number(line.quantity ?? 0)) > 0).length;
}

export function formatRecentSaleParty(
  item: Pick<SaleDocumentListItemResponse, 'partyType' | 'partyId'>,
  customerNames: Record<number, string>,
): string {
  if (item.partyType !== 'customer') return '-';
  const customerId = Number(item.partyId ?? 0);
  if (!Number.isInteger(customerId) || customerId <= 0) return '-';
  return String(customerNames[customerId] ?? '').trim() || '-';
}

export function formatRecentSaleSeller(
  item: Pick<SaleDocumentListItemResponse, 'sellerId'>,
  selectedSeller: SellerOption | null,
): string {
  if (!item.sellerId) return '-';
  if (selectedSeller?.id === item.sellerId) return selectedSeller.displayName;
  return `Sotuvchi #${item.sellerId}`;
}
