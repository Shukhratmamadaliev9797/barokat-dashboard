import { CreateBranchInventoryLineDto } from '../dto/create-branch.dto';

export interface NormalizedBranchInventoryLine {
  bookVariantId: number;
  onHandQuantity: number;
  reservedQuantity: number;
  warehousePurchasePrice: number;
  sellingPrice?: number;
  salePrice?: number;
  retailPrice?: number;
}

export function normalizeOptional(value: unknown): string | undefined {
  if (value == null) return undefined;
  if (typeof value === 'string') {
    const text = value.trim();
    return text || undefined;
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    const text = String(value).trim();
    return text || undefined;
  }
  return undefined;
}

export function normalizeInventoryLines(
  lines: CreateBranchInventoryLineDto[] | undefined,
): NormalizedBranchInventoryLine[] {
  if (!Array.isArray(lines) || lines.length === 0) return [];

  const map = new Map<number, CreateBranchInventoryLineDto>();
  for (const line of lines) {
    const variantId = Number(line.bookVariantId);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    map.set(variantId, line);
  }

  return [...map.values()].map((line) => ({
    bookVariantId: Number(line.bookVariantId),
    onHandQuantity: Math.max(0, Number(line.onHandQuantity ?? 0)),
    reservedQuantity: Math.max(0, Number(line.reservedQuantity ?? 0)),
    warehousePurchasePrice: Math.max(0, Number(line.warehousePurchasePrice ?? 0)),
    sellingPrice:
      line.sellingPrice === undefined
        ? undefined
        : Math.max(0, Number(line.sellingPrice)),
    salePrice:
      line.salePrice === undefined
        ? line.sellingPrice === undefined
          ? undefined
          : Math.max(0, Number(line.sellingPrice))
        : Math.max(0, Number(line.salePrice)),
    retailPrice:
      line.retailPrice === undefined
        ? undefined
        : Math.max(0, Number(line.retailPrice)),
  }));
}
