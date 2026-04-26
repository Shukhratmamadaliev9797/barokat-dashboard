import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { SaleDocumentCurrency } from '../../sale-document/helpers/sale-document.enums';
import type { SaleReturnLine } from '../entities/sale-return-line.entity';
import { round2, toMoney } from './sale-return-core-support.helper';
import type { LinkedSaleLineRow } from './sale-return-core-support.helper';

export type BookVariantPriceRow = {
  id: number | string;
  averagePrice: number | string | null;
  wholesalePrice: number | string | null;
  salePrice: number | string | null;
  retailPrice: number | string | null;
};

export async function getBookVariantPrice(params: {
  bookVariantId: number;
  qr: QueryRunner;
  cache: Map<number, BookVariantPriceRow>;
}): Promise<BookVariantPriceRow> {
  const { bookVariantId, qr, cache } = params;
  const cached = cache.get(bookVariantId);
  if (cached) return cached;

  const rows = (await qr.query(
    `
    SELECT
      bv.id,
      (
        SELECT ib.cost_price
        FROM stock_lot ib
        WHERE ib.book_variant_id = bv.id
          AND ib."isActive" = true
        ORDER BY ib.received_at DESC NULLS LAST, ib.id DESC
        LIMIT 1
      ) AS "averagePrice",
      NULL::numeric AS "wholesalePrice",
      NULL::numeric AS "salePrice",
      NULL::numeric AS "retailPrice"
    FROM book_variant bv
    WHERE bv.id = $1
      AND bv."isActive" = true
    LIMIT 1
    `,
    [bookVariantId],
  )) as BookVariantPriceRow[];
  const row = rows[0];
  if (!row) throw new BadRequestException(`Book variant topilmadi (${bookVariantId})`);
  cache.set(bookVariantId, row);
  return row;
}

export function resolveReturnUnitCostUzs(params: {
  line: SaleReturnLine;
  docCurrency: SaleDocumentCurrency;
  docExchangeRate: number;
  linkedSaleLine?: LinkedSaleLineRow;
  variantPrice: BookVariantPriceRow;
}): number {
  const { line, docCurrency, docExchangeRate, linkedSaleLine, variantPrice } = params;
  const linkedCost = linkedSaleLine?.costPriceFifo == null ? 0 : toMoney(linkedSaleLine.costPriceFifo);
  if (linkedCost > 0) return linkedCost;

  const variantAvg = toMoney(variantPrice.averagePrice);
  if (variantAvg > 0) return variantAvg;

  const refundPrice = toMoney(line.refundPrice);
  if (refundPrice <= 0) {
    throw new BadRequestException(`refundPrice noto'g'ri (return line #${line.id})`);
  }
  return docCurrency === 'USD' ? round2(refundPrice * docExchangeRate) : refundPrice;
}

export function resolveReturnSellingPriceUzs(params: {
  line: SaleReturnLine;
  docCurrency: SaleDocumentCurrency;
  docExchangeRate: number;
  linkedSaleLine?: LinkedSaleLineRow;
  variantPrice: BookVariantPriceRow;
}): number {
  const { line, docCurrency, docExchangeRate, linkedSaleLine, variantPrice } = params;
  const linkedUnitPrice = linkedSaleLine == null ? 0 : toMoney(linkedSaleLine.unitPrice);
  if (linkedUnitPrice > 0) return linkedUnitPrice;

  const refundPrice = toMoney(line.refundPrice);
  if (refundPrice > 0) {
    return docCurrency === 'USD' ? round2(refundPrice * docExchangeRate) : refundPrice;
  }

  return (
    toMoney(variantPrice.retailPrice) ||
    toMoney(variantPrice.salePrice) ||
    toMoney(variantPrice.wholesalePrice) ||
    toMoney(variantPrice.averagePrice) ||
    0
  );
}
