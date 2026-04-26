import type { SupplierOption, SupplierReturnListItem } from '../services/supplier-returns.api';
import type { SupplierReturnRow } from '../types';

export function formatSupplierReturnMoney(value: number) {
  return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 0 }).format(value);
}

export function formatSupplierReturnQuantity(value: number) {
  const amount = Number(value ?? 0);
  if (!Number.isFinite(amount)) return '0';
  return Math.round(amount).toLocaleString('uz-UZ');
}

export function resolveSupplierReturnsPaths(pathname: string) {
  const suppliersPath = pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers'
    : '/suppliers';
  const returnsPath = pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers/returns'
    : '/suppliers/returns';
  return { suppliersPath, returnsPath };
}

export function mapSupplierReturnRows(
  items: SupplierReturnListItem[],
  suppliers: SupplierOption[],
  quantityById: Record<number, number>,
): SupplierReturnRow[] {
  const supplierMetaMap = new Map<number, { name: string; phone: string }>(
    suppliers.map((item) => [
      item.id,
      {
        name: item.name,
        phone: String(item.telephone ?? '').trim(),
      },
    ]),
  );
  return items.map((row) => ({
    id: row.id,
    supplierId: row.supplierId,
    docNo: row.documentNumber,
    date: row.returnDate ? new Date(row.returnDate).toLocaleString('uz-UZ') : '-',
    returnDateValue: row.returnDate,
    supplier: supplierMetaMap.get(row.supplierId)?.name ?? `#${row.supplierId}`,
    supplierPhone: supplierMetaMap.get(row.supplierId)?.phone ?? '',
    paymentType:
      row.paymentType === 'SOM'
        ? "So'm"
        : row.paymentType === 'DOLLAR'
          ? 'Dollar'
          : 'Karta',
    quantity: quantityById[row.id] ?? 0,
    total: Number(row.totalAmount ?? 0),
    status: 'Tasdiqlangan',
  }));
}

export function filterSupplierReturnRows(
  rows: SupplierReturnRow[],
  supplierSearch: string,
  paymentType: string,
  dateFrom: string,
  dateTo: string,
) {
  const fromTime = parseYmdStart(dateFrom);
  const toTime = parseYmdEnd(dateTo);
  return rows.filter((row) => {
    const search = supplierSearch.trim().toLowerCase();
    const bySupplier =
      !search ||
      row.supplier.toLowerCase().includes(search) ||
      row.supplierPhone.toLowerCase().includes(search);

    const byPaymentType = !paymentType || row.paymentType === paymentType;

    const rowTime = Number.isFinite(new Date(row.returnDateValue).getTime())
      ? new Date(row.returnDateValue).getTime()
      : NaN;
    const byDateFrom = !Number.isFinite(fromTime) || (Number.isFinite(rowTime) && rowTime >= fromTime);
    const byDateTo = !Number.isFinite(toTime) || (Number.isFinite(rowTime) && rowTime <= toTime);

    return bySupplier && byPaymentType && byDateFrom && byDateTo;
  });
}

function parseYmdStart(value: string): number {
  if (!value) return NaN;
  const date = new Date(`${value}T00:00:00`);
  return date.getTime();
}

function parseYmdEnd(value: string): number {
  if (!value) return NaN;
  const date = new Date(`${value}T23:59:59.999`);
  return date.getTime();
}
