import type { InventoryDocumentLine } from '../../types/inventory.types';

export function calculateInventoryDetailSummary(lines: InventoryDocumentLine[]) {
  const system = lines.reduce(
    (sum, line) => sum + Number(line.systemQuantity ?? 0),
    0,
  );
  const counted = lines.reduce(
    (sum, line) => sum + Number(line.countedQuantity ?? 0),
    0,
  );
  const diff = lines.reduce(
    (sum, line) => sum + Number(line.differenceQuantity ?? 0),
    0,
  );
  const plusAmount = lines.reduce(
    (sum, line) => sum + Math.max(0, Number(line.differenceAmount ?? 0)),
    0,
  );
  const minusAmount = lines.reduce(
    (sum, line) => sum + Math.max(0, -Number(line.differenceAmount ?? 0)),
    0,
  );

  return { system, counted, diff, plusAmount, minusAmount };
}
