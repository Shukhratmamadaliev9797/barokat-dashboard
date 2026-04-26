import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { SaleReturnDocument } from '../entities/sale-return-document.entity';
import {
  type LinkedSaleHeaderRow,
  type LinkedSaleLineRow,
  toInt,
} from './sale-return-core-support.helper';

export type LinkedSaleConfirmContext = {
  linkedSale: LinkedSaleHeaderRow | null;
  linkedSaleLineMap: Map<number, LinkedSaleLineRow>;
};

export async function loadLinkedSaleConfirmContext(params: {
  doc: SaleReturnDocument;
  qr: QueryRunner;
}): Promise<LinkedSaleConfirmContext> {
  const { doc, qr } = params;
  const linkedSaleLineMap = new Map<number, LinkedSaleLineRow>();
  let linkedSale: LinkedSaleHeaderRow | null = null;

  if (doc.mode !== 'linked') {
    return { linkedSale, linkedSaleLineMap };
  }
  if (!doc.saleDocumentId) {
    throw new BadRequestException('linked qaytarish uchun saleDocumentId kerak');
  }

  const headerRows = (await qr.query(
    `
    SELECT
      sd.id,
      sd.status,
      sd.party_type AS "partyType",
      sd.party_id AS "partyId",
      sd.warehouse_id AS "warehouseId",
      sd.currency,
      sd.exchange_rate AS "exchangeRate",
      sd.document_number AS "documentNumber"
    FROM sale_document sd
    WHERE sd.id = $1
      AND sd."isActive" = true
    FOR UPDATE
    `,
    [doc.saleDocumentId],
  )) as LinkedSaleHeaderRow[];
  linkedSale = headerRows[0] ?? null;
  if (!linkedSale) {
    throw new BadRequestException('Bog‘langan savdo hujjati topilmadi');
  }
  if (
    linkedSale.status !== 'confirmed' &&
    linkedSale.status !== 'returned_partial' &&
    linkedSale.status !== 'returned_full'
  ) {
    throw new BadRequestException("Linked qaytarish faqat tasdiqlangan savdo hujjatiga qilinadi");
  }

  if (doc.partyType !== 'none') {
    const salePartyId = linkedSale.partyId == null ? null : toInt(linkedSale.partyId);
    const returnPartyId = doc.partyId == null ? null : Number(doc.partyId);
    if (doc.partyType !== linkedSale.partyType || returnPartyId !== salePartyId) {
      throw new BadRequestException(
        'Linked qaytarish partyType/partyId bog‘langan savdo bilan mos bo‘lishi kerak',
      );
    }
  }

  const saleLineRows = (await qr.query(
    `
    SELECT
      sdl.id,
      sdl.book_variant_id AS "bookVariantId",
      sdl.quantity,
      sdl.returned_quantity AS "returnedQuantity",
      sdl.unit_price AS "unitPrice",
      sdl.line_total AS "lineTotal",
      sdl.cost_price_fifo AS "costPriceFifo"
    FROM sale_document_line sdl
    WHERE sdl.sale_document_id = $1
      AND sdl."isActive" = true
    FOR UPDATE
    `,
    [doc.saleDocumentId],
  )) as LinkedSaleLineRow[];
  for (const row of saleLineRows) {
    linkedSaleLineMap.set(toInt(row.id), row);
  }

  return { linkedSale, linkedSaleLineMap };
}

export async function updateLinkedSaleAfterReturn(params: {
  doc: SaleReturnDocument;
  qr: QueryRunner;
  userId: string;
  linkedSaleLineMap: Map<number, LinkedSaleLineRow>;
  returnQtyBySaleLine: Map<number, number>;
}): Promise<void> {
  const { doc, qr, userId, linkedSaleLineMap, returnQtyBySaleLine } = params;
  if (doc.mode !== 'linked' || !doc.saleDocumentId) return;

  for (const [saleLineId, addQty] of returnQtyBySaleLine.entries()) {
    const saleLine = linkedSaleLineMap.get(saleLineId);
    if (!saleLine) continue;
    const newReturnedQty = toInt(saleLine.returnedQuantity) + addQty;
    const soldQty = toInt(saleLine.quantity);
    await qr.query(
      `
      UPDATE sale_document_line
      SET returned_quantity = $1,
          is_returned = $2,
          "updatedAt" = NOW(),
          "updatedBy" = $3
      WHERE id = $4
      `,
      [newReturnedQty, newReturnedQty >= soldQty, userId, saleLineId],
    );
  }

  const saleStatusRows = (await qr.query(
    `
    SELECT
      quantity,
      returned_quantity AS "returnedQuantity"
    FROM sale_document_line
    WHERE sale_document_id = $1
      AND "isActive" = true
    `,
    [doc.saleDocumentId],
  )) as Array<{ quantity: number | string; returnedQuantity: number | string }>;

  const allReturned =
    saleStatusRows.length > 0 &&
    saleStatusRows.every((row) => toInt(row.returnedQuantity) >= toInt(row.quantity));
  const anyReturned = saleStatusRows.some((row) => toInt(row.returnedQuantity) > 0);
  const nextSaleStatus = allReturned ? 'returned_full' : anyReturned ? 'returned_partial' : 'confirmed';

  await qr.query(
    `
    UPDATE sale_document
    SET status = $1,
        "updatedAt" = NOW(),
        "updatedBy" = $2
    WHERE id = $3
    `,
    [nextSaleStatus, userId, doc.saleDocumentId],
  );
}
