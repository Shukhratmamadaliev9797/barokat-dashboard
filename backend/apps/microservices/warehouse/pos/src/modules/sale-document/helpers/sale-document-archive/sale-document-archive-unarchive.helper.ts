import { BadRequestException, NotFoundException } from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import type { DataSource } from 'typeorm';
import { SaleDocumentLine } from '../../entities/sale-document-line.entity';
import { SaleDocument } from '../../entities/sale-document.entity';
import { SalePaymentLine } from '../../entities/sale-payment-line.entity';
import {
  calculateSaleDocumentDraftTotals,
  fixed2,
  fixed4,
} from '../sale-document-draft.helper';
import { round2 } from '../sale-document-posting-support.helper';
import {
  getLatestVariantPrices,
  pickTierPrice,
} from './sale-document-archive-pricing.helper';

export async function unarchiveSaleDocument(params: {
  id: number;
  userId: string;
  refreshPrices: boolean;
  dataSource: DataSource;
  findOne: (id: number) => Promise<SaleDocument>;
}): Promise<SaleDocument> {
  const { id, userId, refreshPrices, dataSource, findOne } = params;
  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();
  try {
    const docRepo = qr.manager.getRepository(SaleDocument);
    const lineRepo = qr.manager.getRepository(SaleDocumentLine);
    const paymentRepo = qr.manager.getRepository(SalePaymentLine);
    const doc = await docRepo
      .createQueryBuilder('sd')
      .setLock('pessimistic_write')
      .where('sd.id = :id', { id })
      .andWhere('sd."isActive" = true')
      .getOne();
    if (!doc) throw new NotFoundException('Savdo hujjati topilmadi');
    if (doc.status !== 'archived') {
      throw new BadRequestException('Faqat arxivlangan hujjatni arxivdan chiqarish mumkin');
    }
    const lines = await lineRepo
      .createQueryBuilder('line')
      .setLock('pessimistic_write')
      .where('line.saleDocumentId = :saleDocumentId', { saleDocumentId: id })
      .andWhere('line."isActive" = true')
      .orderBy('line.id', 'ASC')
      .getMany();
    const payments = await paymentRepo.find({
      where: { saleDocumentId: id, isActive: true },
      order: { id: 'ASC' },
    });

    if (refreshPrices && lines.length > 0) {
      const exchangeRate =
        doc.currency === 'USD'
          ? (await getCurrentExchangeRate(qr.manager, 'USD', 'UZS')).rate
          : 1;
      if (doc.currency === 'USD') doc.exchangeRate = fixed4(exchangeRate);
      const variantIds = [...new Set(lines.map((line) => Number(line.bookVariantId)))];
      const prices = await getLatestVariantPrices(qr, variantIds);
      const byVariant = new Map<number, (typeof prices)[number]>();
      for (const row of prices) byVariant.set(Number(row.bookVariantId), row);

      for (const line of lines) {
        if (line.priceTier === 'manual') continue;
        const source = byVariant.get(Number(line.bookVariantId));
        if (!source) continue;
        const baseUzs = pickTierPrice(source, line.priceTier);
        if (baseUzs <= 0) continue;
        const nextUnitPrice = doc.currency === 'USD' ? round2(baseUzs / exchangeRate) : round2(baseUzs);
        const nextLineDiscount = Math.min(
          round2(Number(line.lineDiscount)),
          round2(nextUnitPrice * line.quantity),
        );
      const nextLineTotal = round2(
        Math.max(0, nextUnitPrice * line.quantity - nextLineDiscount),
      );
        line.unitPrice = fixed2(nextUnitPrice);
        line.lineDiscount = fixed2(nextLineDiscount);
        line.lineTotal = fixed2(nextLineTotal);
        line.updatedBy = userId;
      }
    }

    const totals = calculateSaleDocumentDraftTotals(
      lines.map((line) => ({
        bookVariantId: line.bookVariantId,
        barcodeSnapshot: line.barcodeSnapshot,
        titleSnapshot: line.titleSnapshot,
        quantity: line.quantity,
        unitPrice: Number(line.unitPrice),
        lineDiscount: Number(line.lineDiscount),
        priceTier: line.priceTier,
      })),
      payments.map((payment) => ({
        method: payment.method,
        currency: payment.currency,
        amount: Number(payment.amount),
        exchangeRate: Number(payment.exchangeRate),
        externalRef: payment.externalRef,
        notes: payment.notes,
      })),
      doc.currency,
    );
    await lineRepo.save(lines);
    doc.status = 'draft';
    doc.subtotal = fixed2(totals.subtotal);
    doc.discountTotal = fixed2(totals.discountTotal);
    doc.grandTotal = fixed2(totals.grandTotal);
    doc.paidTotal = fixed2(totals.paidTotal);
    doc.debtTotal = fixed2(totals.debtTotal);
    doc.exchangeRate = fixed4(
      Number(doc.currency === 'USD' ? doc.exchangeRate : 1),
    );
    doc.updatedBy = userId;
    await docRepo.save(doc);
    await qr.commitTransaction();
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
  return findOne(id);
}
