import { BadRequestException } from '@nestjs/common';
import type { CreateSupplierDiscountDto } from '../dto/create-supplier-discount.dto';

export type NormalizedSupplierDiscountLine = CreateSupplierDiscountDto['lines'][number] & {
  quantity: number;
  oldPrice: number;
  newPrice: number;
  oldLineTotal: number;
  newLineTotal: number;
};

export function normalizeSupplierDiscountLines(
  lines: CreateSupplierDiscountDto['lines'],
): {
  lines: NormalizedSupplierDiscountLine[];
  oldTotalAmount: number;
  newTotalAmount: number;
  discountAmount: number;
} {
  const normalizedLines = lines.map((line) => {
    const quantity = Number(line.quantity);
    const oldPrice = Number(line.oldPrice);
    const newPrice = Number(line.newPrice);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      throw new BadRequestException('Miqdor noto‘g‘ri');
    }
    if (!Number.isFinite(oldPrice) || oldPrice <= 0) {
      throw new BadRequestException('Eski narx noto‘g‘ri');
    }
    if (!Number.isFinite(newPrice) || newPrice < 0) {
      throw new BadRequestException('Yangi narx noto‘g‘ri');
    }
    if (newPrice > oldPrice) {
      throw new BadRequestException('Yangi narx eski narxdan katta bo‘lishi mumkin emas');
    }
    return {
      ...line,
      quantity,
      oldPrice,
      newPrice,
      oldLineTotal: Number((quantity * oldPrice).toFixed(2)),
      newLineTotal: Number((quantity * newPrice).toFixed(2)),
    };
  });

  const oldTotalAmount = Number(
    normalizedLines.reduce((sum, line) => sum + line.oldLineTotal, 0).toFixed(2),
  );
  const newTotalAmount = Number(
    normalizedLines.reduce((sum, line) => sum + line.newLineTotal, 0).toFixed(2),
  );
  const discountAmount = Number((oldTotalAmount - newTotalAmount).toFixed(2));
  if (discountAmount <= 0) {
    throw new BadRequestException('Chegirma summasi 0 dan katta bo‘lishi kerak');
  }

  return {
    lines: normalizedLines,
    oldTotalAmount,
    newTotalAmount,
    discountAmount,
  };
}
