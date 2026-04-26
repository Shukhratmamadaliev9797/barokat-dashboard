import type { CashbookApiRow } from '../types';

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    'http://localhost:9000/api'
  )
    .toString()
    .trim()
    .replace(/\/$/, '');
}

export function formatDateYmd(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export function getOperationLabel(
  type: string,
  referenceType: string | null,
  direction?: string | null,
  notes?: string | null,
  ownerType?: string | null,
): string {
  const normalizedType = String(type ?? '').trim().toUpperCase();
  const normalizedRef = String(referenceType ?? '').trim().toLowerCase();
  const normalizedDirection = String(direction ?? '').trim().toUpperCase();
  const normalizedNotes = String(notes ?? '').trim().toLowerCase();
  const normalizedOwnerType = String(ownerType ?? '').trim().toLowerCase();

  const isCashFlowByRef =
    normalizedRef === 'cash_flow' ||
    normalizedRef === 'cashflow' ||
    normalizedRef === 'cash_flow_document';
  const isCashFlowByNotes =
    normalizedRef === '' &&
    normalizedType === 'ADJUSTMENT' &&
    (normalizedNotes.includes('kassa kirim-chiqim') ||
      normalizedNotes.includes('kassa hujjati'));
  const isCashFlowByOwner =
    normalizedRef === '' &&
    normalizedType === 'ADJUSTMENT' &&
    normalizedOwnerType === 'employee';
  if (isCashFlowByRef || isCashFlowByNotes) {
    return normalizedDirection === 'DEBIT' ? 'Kassa kirim' : 'Kassa chiqim';
  }
  if (isCashFlowByOwner) {
    return normalizedDirection === 'DEBIT' ? 'Kassa kirim' : 'Kassa chiqim';
  }

  if (normalizedRef === 'sale' || normalizedRef === 'retail_sale') {
    return 'Mahsulotlar savdosi';
  }
  if (normalizedRef === 'sale_return') return 'Mahsulot qaytarish';

  if (normalizedRef === 'employee_advance') return "Hodim avans to'lovi";
  if (normalizedRef === 'employee_salary_payment') return "Hodim oylik to'lovi";

  if (normalizedRef === 'customer_payment') return "Xaridor to'lovi";
  if (normalizedRef === 'customer_refund') return "Xaridor qo'shimcha qarzi";

  if (normalizedRef === 'supplier_payment') {
    return normalizedDirection === 'DEBIT'
      ? "Ta'minotchi to'lovi"
      : "Ta'minotchiga to'lov";
  }
  if (normalizedRef === 'supplier_return') return "Ta'minotchiga tovar qaytarish";
  if (normalizedRef === 'supplier_discount') return "Ta'minotchi chegirmasi";
  if (normalizedRef === 'purchase_receipt' || normalizedRef === 'kirim_document') {
    return 'Tovar kirimi';
  }

  if (normalizedRef === 'branch_payment') return "Fillial to'lovi";
  if (normalizedRef === 'branch_payment_reversal') return "Fillial to'lovi bekor qilinishi";
  if (normalizedRef === 'branch_replenishment') return 'Fillial kirim/o‘tkazma amaliyoti';
  if (normalizedRef === 'branch_warehouse_transfer') return "Fillial o'tkazmasi";

  if (normalizedRef === 'online_order_sale') return 'Onlayn buyurtma savdosi';
  if (normalizedRef === 'online_order_payment') return "Onlayn buyurtma to'lovi";
  if (normalizedRef === 'online_order_cancel') return 'Onlayn buyurtma bekor qilinishi';
  if (normalizedRef === 'online_order_refund') return 'Onlayn buyurtma refund';

  if (normalizedType === 'SUPPLIER_PAYMENT') {
    return normalizedDirection === 'DEBIT'
      ? "Ta'minotchi to'lovi"
      : "Ta'minotchiga to'lov";
  }
  if (normalizedType === 'CUSTOMER_PAYMENT') return "Xaridor to'lovi";
  if (normalizedType === 'KIRIM') return 'Kirim amaliyoti';
  if (normalizedType === 'SALE') return 'Mahsulotlar savdosi';
  if (normalizedType === 'ADJUSTMENT') return "To'lov amaliyoti";
  if (normalizedType.includes('SUPPLIER')) return "Ta'minotchi amaliyoti";
  if (normalizedType.includes('CUSTOMER') || normalizedType.includes('CLIENT')) return 'Xaridor amaliyoti';
  if (normalizedType.includes('RETURN')) return 'Mahsulot qaytarish';
  if (normalizedType.includes('SALE')) return 'Mahsulotlar savdosi';

  return 'Kassa amaliyoti';
}

export function getDocumentLabel(row: CashbookApiRow): string {
  const normalizedNotes = String(row.notes ?? '').trim().toLowerCase();
  const normalizedRef = String(row.referenceType ?? '').trim().toLowerCase();
  const operation = normalizedRef
    ? getOperationLabel(
        row.type,
        row.referenceType,
        row.direction,
        row.notes,
        row.ownerType ?? null,
      )
    : normalizedNotes.includes('qaytarish') || normalizedNotes.includes('refund')
      ? 'Mahsulot qaytarish'
      : row.referenceType == null && normalizedNotes.includes('oylik hisoblash')
        ? 'Hodim oylik hisoblash'
        : getOperationLabel(
            row.type,
            row.referenceType,
            row.direction,
            row.notes,
            row.ownerType ?? null,
          );
  if (operation === 'Kassa kirim' || operation === 'Kassa chiqim') return operation;
  if (row.referenceId) return `${operation} #${row.referenceId}`;
  return operation;
}

export function getCashFlowAsosFromNotes(notes: string | null): string {
  const raw = String(notes ?? '').trim();
  if (!raw) return '-';

  const withoutDocRef = raw
    .replace(/\s*\(KASSA KIRIM-CHIQIM[^)]*\)\s*$/i, '')
    .replace(/\s*\(kassa kirim-chiqim[^)]*\)\s*$/i, '')
    .trim();

  const cleaned = withoutDocRef
    .replace(/^Kassa hujjati tahrirlandi:\s*eski yozuv bekor qilindi[:\s-]*/i, '')
    .replace(/^Kassa hujjati bekor qilindi[:\s-]*/i, '')
    .trim();
  const firstLine = cleaned.split(/\r?\n/u)[0]?.trim() || '';
  const normalized = firstLine
    .replace(/^asos\s*[:\-–—]?\s*/iu, '')
    .replace(/^izoh\s*[:\-–—]?\s*/iu, '')
    .trim();
  const asosOnly = normalized.split(/\s*[-–—•|:]\s*/u)[0]?.trim() || '';

  return asosOnly || '-';
}
