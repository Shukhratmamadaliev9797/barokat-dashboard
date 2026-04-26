import type {
  DraftLine,
  InventorySummary,
  InventoryTableTotals,
} from '../types/inventory-create.types';

export function defaultDateTimeLocal() {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export function createEmptyLine(localId: number): DraftLine {
  return {
    localId,
    search: '',
    code: '',
    title: '',
    lotNumber: '',
    unit: '',
    systemQuantity: 0,
    incomingCount: 0,
    countedQuantity: 0,
    differenceQuantity: 0,
    unitCost: '0.00',
    differenceAmount: '0.00',
  };
}

export function applyCounted(line: DraftLine, countedQuantity: number): DraftLine {
  const diff = countedQuantity - Number(line.systemQuantity ?? 0);
  const amount = diff * Number(line.unitCost ?? 0);
  return {
    ...line,
    countedQuantity,
    differenceQuantity: diff,
    differenceAmount: amount.toFixed(2),
  };
}

export function normalizeSearchText(value: string) {
  return value.trim().toLocaleLowerCase();
}

export function normalizeSearchCode(value: string) {
  return value.replace(/\s+/g, '').trim().toLocaleLowerCase();
}

export function formatPrice(value: number | string) {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric)) return '0.00';
  return numeric.toLocaleString('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatQty(value: number, maxFractionDigits = 3) {
  if (!Number.isFinite(value)) return '0';
  return value.toLocaleString('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export type InventoryUnitGroup = 'qadoq' | 'dona' | 'kg' | 'gram' | 'other';

export function normalizeUnitGroup(unit: string | null | undefined): InventoryUnitGroup {
  const normalized = String(unit ?? '')
    .trim()
    .toLocaleLowerCase();

  if (normalized === 'qadoq') return 'qadoq';
  if (normalized === 'dona') return 'dona';
  if (normalized === 'kg' || normalized === 'kilogram') return 'kg';
  if (normalized === 'gram' || normalized === 'gr' || normalized === 'g') return 'gram';
  return 'other';
}

export function splitCountedByUnit(unit: string | null | undefined, counted: number) {
  const group = normalizeUnitGroup(unit);
  if (group === 'qadoq') return { qadoq: counted, kg: 0, dona: 0 };
  if (group === 'dona') return { qadoq: 0, kg: 0, dona: counted };
  if (group === 'kg') return { qadoq: 0, kg: counted, dona: 0 };
  if (group === 'gram') return { qadoq: 0, kg: counted / 1000, dona: 0 };
  return { qadoq: 0, kg: 0, dona: 0 };
}

export function calculateSummary(lines: DraftLine[]): InventorySummary {
  const selectedLines = lines.filter(
    (line) => Number.isInteger(line.bookVariantId) && Number(line.bookVariantId) > 0,
  );

  return {
    system: selectedLines.reduce((sum, line) => sum + Number(line.systemQuantity ?? 0), 0),
    counted: selectedLines.reduce((sum, line) => sum + Number(line.countedQuantity ?? 0), 0),
    diff: selectedLines.reduce((sum, line) => sum + Number(line.differenceQuantity ?? 0), 0),
  };
}

export function calculateTableTotals(lines: DraftLine[]): InventoryTableTotals {
  const totals = lines.reduce(
    (acc, line) => {
      const system = Number(line.systemQuantity ?? 0);
      const counted = Number(line.countedQuantity ?? 0);
      const incomingCount = Number(line.incomingCount ?? 0);
      const diffQty = Number(line.differenceQuantity ?? 0);
      const unitCost = Number(line.unitCost ?? 0);
      const diffAmount = Number(line.differenceAmount ?? 0);
      const { qadoq, kg, dona } = splitCountedByUnit(line.unit, counted);

      acc.systemQuantity += system;
      acc.incomingCount += incomingCount;
      acc.countedQuantity += counted;
      acc.diffQuantity += diffQty;
      acc.stockAmount += system * unitCost;

      acc.qadoq += qadoq;
      acc.kg += kg;
      acc.dona += dona;

      if (diffQty > 0) acc.positiveDiffQty += diffQty;
      if (diffQty < 0) acc.negativeDiffQty += Math.abs(diffQty);
      if (diffAmount > 0) acc.positiveDiffAmount += diffAmount;
      if (diffAmount < 0) acc.negativeDiffAmount += Math.abs(diffAmount);

      return acc;
    },
    {
      systemQuantity: 0,
      incomingCount: 0,
      countedQuantity: 0,
      diffQuantity: 0,
      qadoq: 0,
      kg: 0,
      dona: 0,
      stockAmount: 0,
      positiveDiffQty: 0,
      negativeDiffQty: 0,
      positiveDiffAmount: 0,
      negativeDiffAmount: 0,
      avgIncomingPrice: 0,
    } as InventoryTableTotals,
  );

  totals.avgIncomingPrice =
    totals.systemQuantity > 0 ? totals.stockAmount / totals.systemQuantity : 0;

  return totals;
}
