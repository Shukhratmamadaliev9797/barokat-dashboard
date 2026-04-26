import { InventoryDocument } from '../entities/inventory-document.entity';
import { InventoryDocumentLine } from '../entities/inventory-document-line.entity';
import type { InventoryDocumentListItemDto } from '../dto/inventory-document-list-response.dto';
import type {
  InventoryDocumentLineResponseDto,
  InventoryDocumentResponseDto,
  InventoryDocumentSummaryResponseDto,
} from '../dto/inventory-document-response.dto';

function toLineResponse(
  line: InventoryDocumentLine,
): InventoryDocumentLineResponseDto {
  return {
    id: line.id,
    bookVariantId: line.bookVariantId,
    code: line.code,
    title: line.title,
    unit: line.unit ?? undefined,
    systemQuantity: Number(line.systemQuantity ?? 0),
    countedQuantity: Number(line.countedQuantity ?? 0),
    differenceQuantity: Number(line.differenceQuantity ?? 0),
    unitCost: String(line.unitCost ?? '0'),
    differenceAmount: String(line.differenceAmount ?? '0'),
  };
}

function toSummary(
  lines: InventoryDocumentLine[],
): InventoryDocumentSummaryResponseDto {
  const systemQuantityTotal = lines.reduce(
    (sum, line) => sum + Number(line.systemQuantity ?? 0),
    0,
  );
  const countedQuantityTotal = lines.reduce(
    (sum, line) => sum + Number(line.countedQuantity ?? 0),
    0,
  );
  const differenceQuantityTotal = lines.reduce(
    (sum, line) => sum + Number(line.differenceQuantity ?? 0),
    0,
  );

  const differencePlusAmountValue = lines.reduce((sum, line) => {
    const amount = Number(line.differenceAmount ?? 0);
    return amount > 0 ? sum + amount : sum;
  }, 0);
  const differenceMinusAmountValue = lines.reduce((sum, line) => {
    const amount = Number(line.differenceAmount ?? 0);
    return amount < 0 ? sum + Math.abs(amount) : sum;
  }, 0);

  return {
    systemQuantityTotal,
    countedQuantityTotal,
    differenceQuantityTotal,
    differencePlusAmount: differencePlusAmountValue.toFixed(2),
    differenceMinusAmount: differenceMinusAmountValue.toFixed(2),
  };
}

export function toInventoryDocumentResponse(
  doc: InventoryDocument,
): InventoryDocumentResponseDto {
  const lines = (doc.lines ?? []).map(toLineResponse);
  return {
    id: doc.id,
    documentNumber: doc.documentNumber,
    status: doc.status,
    warehouseId: Number(doc.warehouseId ?? 1),
    countedAt: doc.countedAt,
    responsibleUserId: doc.responsibleUserId ?? undefined,
    responsibleName: doc.responsibleName ?? undefined,
    notes: doc.notes ?? undefined,
    inProgressStartedAt: doc.inProgressStartedAt ?? undefined,
    snapshotTakenAt: doc.snapshotTakenAt ?? undefined,
    lastRecheckAt: doc.lastRecheckAt ?? undefined,
    recheckRequired: Boolean(doc.recheckRequired),
    confirmedAt: doc.confirmedAt ?? undefined,
    confirmedBy: doc.confirmedBy ?? undefined,
    summary: toSummary(doc.lines ?? []),
    lines,
    createdAt: doc.createdAt,
  };
}

export function toInventoryDocumentListItem(
  row: InventoryDocumentListItemDto,
): InventoryDocumentListItemDto {
  return {
    ...row,
    id: Number(row.id),
    warehouseId: Number(row.warehouseId ?? 1),
    lineCount: Number(row.lineCount ?? 0),
    differenceQuantityTotal: Number(row.differenceQuantityTotal ?? 0),
    differenceAmountTotal: String(row.differenceAmountTotal ?? '0'),
    countedAt: new Date(row.countedAt),
    createdAt: new Date(row.createdAt),
  };
}
