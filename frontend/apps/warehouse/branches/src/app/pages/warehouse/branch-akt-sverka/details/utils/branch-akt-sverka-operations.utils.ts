import type { BranchFinancialTransaction } from '../types';

export function buildOperationLabel(item: BranchFinancialTransaction) {
  const referenceType = String(item.referenceType ?? '').toLowerCase();
  const normalizedType = String(item.type ?? '').toUpperCase();
  const normalizedDirection = String(item.direction ?? '').toUpperCase();
  const normalizedNotes = String(item.notes ?? '').toLowerCase();
  const normalizedNotesCompact = normalizedNotes
    .replace(/[ʻ’`']/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const isBranchReplenishment =
    referenceType === 'branch_replenishment' ||
    normalizedType === 'BRANCH_REPLENISHMENT';
  const isTransferFlow =
    normalizedNotesCompact.includes('otkazma') ||
    normalizedNotesCompact.includes("o'tkazma");
  const isOrderSaleFlow =
    normalizedNotesCompact.includes('buyurtma') ||
    normalizedNotesCompact.includes('sotish');
  const isCancelLike =
    normalizedDirection === 'CREDIT' ||
    normalizedNotes.includes('bekor') ||
    normalizedNotes.includes('reversal') ||
    normalizedNotes.includes('cancel');

  if (isBranchReplenishment && isCancelLike) {
    const ref = item.referenceId ? ` #${item.referenceId}` : '';
    return isTransferFlow
      ? `Skladga tovar o'tkazishni bekor qilish${ref}`
      : `Skladga tovar sotishni bekor qilish${ref}`;
  }
  if (isBranchReplenishment && isTransferFlow) {
    const ref = item.referenceId ? ` #${item.referenceId}` : '';
    return `Skladga tovar o'tkazish${ref}`;
  }
  if (isBranchReplenishment && isOrderSaleFlow) {
    const ref = item.referenceId ? ` #${item.referenceId}` : '';
    return `Skladga tovar sotish${ref}`;
  }

  const byRef: Record<string, string> = {
    branch_replenishment: 'Skladga tovar sotish',
    branch_payment: "Fillial to'lovi",
    branch_payment_reversal: 'Fillial tolov bekor qilish',
    supplier_payment: "Fillialga to'lov",
  };
  const byType: Record<string, string> = {
    BRANCH_REPLENISHMENT: 'Skladga tovar sotish',
    BRANCH_PAYMENT: "Fillial to'lovi",
    BRANCH_TRANSFER: 'Fillial operatsiyasi',
    SALE: 'Savdo',
    ADJUSTMENT: 'Tuzatish',
  };

  const label =
    (referenceType && byRef[referenceType]) ||
    byType[normalizedType] ||
    item.referenceType ||
    item.type ||
    'Operatsiya';
  const ref = item.referenceId ? ` #${item.referenceId}` : '';
  return `${label}${ref}`;
}

export function buildOperationNavigationPath(
  item: BranchFinancialTransaction,
  branchId: number,
) {
  const referenceId = Number(item.referenceId ?? 0);
  if (referenceId <= 0) return null;

  const referenceType = String(item.referenceType ?? '').toLowerCase();
  const notes = String(item.notes ?? '').toLowerCase();
  const isTransfer =
    notes.includes('otkazma') ||
    notes.includes("o'tkazma") ||
    notes.includes("o‘tkazma");

  if (referenceType === 'branch_replenishment') {
    return isTransfer
      ? `/main-warehouse/branches/transfers/${referenceId}?transferId=${referenceId}&branchId=${branchId}`
      : `/main-warehouse/branches/orders/${referenceId}?requestId=${referenceId}&branchId=${branchId}`;
  }

  if (referenceType === 'branch_payment' || referenceType === 'supplier_payment') {
    return `/main-warehouse/branches/payments?branchId=${branchId}`;
  }

  return null;
}

export function mapFinancialTransactionRow(row: Record<string, unknown>) {
  return {
    id: Number(row.id ?? 0),
    type: String(row.type ?? ''),
    direction:
      String(row.direction ?? '').toUpperCase() === 'CREDIT' ? 'CREDIT' : 'DEBIT',
    currency:
      String(row.currency ?? '').toUpperCase() === 'USD'
        ? 'USD'
        : String(row.currency ?? '').toUpperCase() === 'CARD'
          ? 'CARD'
          : 'UZS',
    amount: Number(row.amount ?? 0),
    transactionDate: String(row.transactionDate ?? ''),
    referenceType: row.referenceType ? String(row.referenceType) : null,
    referenceId: row.referenceId == null ? null : Number(row.referenceId ?? 0),
    notes: row.notes ? String(row.notes) : null,
  } as const;
}
