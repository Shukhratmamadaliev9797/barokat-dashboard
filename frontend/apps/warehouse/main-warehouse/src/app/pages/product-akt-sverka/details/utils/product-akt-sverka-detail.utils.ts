export function formatQty(value: string | number) {
  const normalized = Number(value ?? 0);
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  }).format(Number.isFinite(normalized) ? normalized : 0);
}

export function formatDateTime(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('ru-RU');
}

export function formatYmd(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('ru-RU');
}

export function kindLabel(kind?: string) {
  return kind === 'product' ? 'Tovar' : 'Kitob';
}

export function toYmdLocal(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function resolveOperationLink(sourceType: string, sourceId: number) {
  if (!Number.isInteger(sourceId) || sourceId <= 0) return null;
  const normalized = String(sourceType ?? '').toLowerCase();
  if (normalized === 'purchase_receipt') return `/suppliers/incoming/${sourceId}`;
  if (normalized === 'sale') return `/pos/sales-history/${sourceId}`;
  if (normalized === 'supplier_return') return `/suppliers/returns/${sourceId}`;
  if (normalized === 'inventory_document') {
    return `/main-warehouse/inspection/inventory/${sourceId}`;
  }
  if (normalized === 'sale_return') return `/pos/customer-returns/${sourceId}`;
  if (normalized === 'branch_replenishment') {
    return `/main-warehouse/branches/orders/${sourceId}`;
  }
  return null;
}
