import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { SaleReturnDocument } from '../entities/sale-return-document.entity';
import type { SaleReturnLine } from '../entities/sale-return-line.entity';
import {
  fixed2,
  insertInventoryMovement,
  round2,
  toInt,
  toPositiveOrDefault,
  type LinkedSaleLineRow,
} from './sale-return-core-support.helper';
import {
  getBookVariantPrice,
  resolveReturnSellingPriceUzs,
  resolveReturnUnitCostUzs,
  type BookVariantPriceRow,
} from './sale-return-pricing.helper';

export async function validateLinesAndApplyReturnRestock(params: {
  doc: SaleReturnDocument;
  qr: QueryRunner;
  userId: string;
  now: Date;
  lines: SaleReturnLine[];
  linkedSaleLineMap: Map<number, LinkedSaleLineRow>;
}): Promise<Map<number, number>> {
  const { doc, qr, userId, now, lines, linkedSaleLineMap } = params;
  const returnQtyBySaleLine = new Map<number, number>();
  const variantPriceCache = new Map<number, BookVariantPriceRow>();

  for (const line of lines) {
    if (doc.mode === 'linked') {
      if (!line.saleDocumentLineId) {
        throw new BadRequestException('linked qaytarish satrlarida saleDocumentLineId bo‘lishi shart');
      }
      const saleLine = linkedSaleLineMap.get(line.saleDocumentLineId);
      if (!saleLine) {
        throw new BadRequestException(
          `Savdo satri topilmadi (saleDocumentLineId=${line.saleDocumentLineId})`,
        );
      }
      if (toInt(saleLine.bookVariantId) !== line.bookVariantId) {
        throw new BadRequestException(
          `Qaytarish satri varianti linked savdo satri bilan mos emas (#${line.id})`,
        );
      }

      const alreadyReturned = toInt(saleLine.returnedQuantity);
      const pendingReturn = returnQtyBySaleLine.get(line.saleDocumentLineId) ?? 0;
      const soldQty = toInt(saleLine.quantity);
      if (alreadyReturned + pendingReturn + line.quantity > soldQty) {
        throw new BadRequestException(
          `Qaytarish miqdori sotilgan miqdordan oshib ketmoqda (saleLine=${saleLine.id})`,
        );
      }
      returnQtyBySaleLine.set(line.saleDocumentLineId, pendingReturn + line.quantity);
    }

    if (line.restockMode === 'writeoff') {
      continue;
    }

    const saleLine =
      line.saleDocumentLineId != null ? linkedSaleLineMap.get(line.saleDocumentLineId) : undefined;
    const variantPrice = await getBookVariantPrice({
      bookVariantId: line.bookVariantId,
      qr,
      cache: variantPriceCache,
    });
    const unitCostUzs = resolveReturnUnitCostUzs({
      line,
      docCurrency: doc.currency,
      docExchangeRate: toPositiveOrDefault(doc.exchangeRate, 1),
      linkedSaleLine: saleLine,
      variantPrice,
    });
    const sellingPriceUzs = resolveReturnSellingPriceUzs({
      line,
      docCurrency: doc.currency,
      docExchangeRate: toPositiveOrDefault(doc.exchangeRate, 1),
      linkedSaleLine: saleLine,
      variantPrice,
    });

    const insertedBatchRows = (await qr.query(
      `
      INSERT INTO stock_lot
        (book_variant_id, quantity, cost_price, wholesale_price,
         sale_price, retail_price, received_at, supplier_id, purchase_receipt_id, lot_number,
         "isActive", "createdAt", "updatedAt", "createdBy")
      VALUES
        ($1, $2, $3, $4,
         $4, $4, $5, NULL, NULL, NULL,
         true, NOW(), NOW(), $6)
      RETURNING id
      `,
      [line.bookVariantId, line.quantity, fixed2(unitCostUzs), fixed2(sellingPriceUzs), now, userId],
    )) as Array<{ id: number | string }>;
    const batchId = toInt(insertedBatchRows[0]?.id);
    if (!batchId) {
      throw new BadRequestException('Qaytarishda stock_lot yaratib bo‘lmadi');
    }

    await insertInventoryMovement(qr, {
      userId,
      bookVariantId: line.bookVariantId,
      direction: 'RETURN_IN',
      sourceType: 'sale_return',
      sourceId: doc.id,
      sourceLineId: line.id,
      batchId,
      quantity: line.quantity,
      unitCost: unitCostUzs,
      currency: 'UZS',
      exchangeRate: 1,
      amountInUzs: round2(unitCostUzs * line.quantity),
      movedAt: now,
      notes: `Qaytarish #${doc.documentNumber} restock`,
    });
  }

  return returnQtyBySaleLine;
}
