import type { Repository } from 'typeorm';
import type {
  CreateSaleDocumentLineDto,
  CreateSalePaymentLineDto,
} from '../../dto/create-sale-document.dto';
import type { SaleDocumentLine } from '../../entities/sale-document-line.entity';
import type { SalePaymentLine } from '../../entities/sale-payment-line.entity';
import { fixed2, fixed4, normalizePaymentExchangeRate, round2 } from './sale-document-draft-math.helper';

export async function replaceSaleDocumentLinesAndPayments(params: {
  saleDocumentId: number;
  lines: CreateSaleDocumentLineDto[];
  payments: CreateSalePaymentLineDto[];
  lineRepo: Repository<SaleDocumentLine>;
  paymentRepo: Repository<SalePaymentLine>;
}): Promise<void> {
  const { saleDocumentId, lines, payments, lineRepo, paymentRepo } = params;
  await softDeleteSaleDocumentLines(saleDocumentId, lineRepo);
  await softDeleteSaleDocumentPayments(saleDocumentId, paymentRepo);

  if (lines.length > 0) {
    const toSave = lines.map((line) => {
      const unitPrice = round2(Number(line.unitPrice));
      const lineDiscount = round2(Number(line.lineDiscount ?? 0));
      const lineTotal = round2(unitPrice * Number(line.quantity) - lineDiscount);
      return lineRepo.create({
        legacyBranchSaleDocumentId: saleDocumentId,
        saleDocumentId,
        bookVariantId: line.bookVariantId,
        barcodeSnapshot: line.barcodeSnapshot?.trim() || undefined,
        titleSnapshot: line.titleSnapshot?.trim() || undefined,
        quantity: line.quantity,
        unitPrice: fixed2(unitPrice),
        lineDiscount: fixed2(lineDiscount),
        lineTotal: fixed2(lineTotal),
        priceTier: line.priceTier ?? 'retail',
        isReturned: false,
        returnedQuantity: 0,
        reservedQuantity: 0,
      });
    });
    await lineRepo.save(toSave);
  }

  if (payments.length > 0) {
    const toSave = payments.map((payment) => {
      const amount = round2(Number(payment.amount));
      const exchangeRate = normalizePaymentExchangeRate(payment.currency, payment.exchangeRate);
      return paymentRepo.create({
        legacyBranchSaleDocumentId: saleDocumentId,
        saleDocumentId,
        method: payment.method,
        currency: payment.currency,
        amount: fixed2(amount),
        exchangeRate: fixed4(exchangeRate),
        amountInUzs: fixed2(round2(amount * exchangeRate)),
        externalRef: payment.externalRef?.trim() || undefined,
        notes: payment.notes?.trim() || undefined,
      });
    });
    await paymentRepo.save(toSave);
  }
}

async function softDeleteSaleDocumentLines(
  saleDocumentId: number,
  lineRepo: Repository<SaleDocumentLine>,
): Promise<void> {
  const rows = await lineRepo.find({ where: { saleDocumentId, isActive: true } });
  if (rows.length === 0) return;
  for (const row of rows) {
    row.isActive = false;
    row.deletedAt = new Date();
  }
  await lineRepo.save(rows);
}

async function softDeleteSaleDocumentPayments(
  saleDocumentId: number,
  paymentRepo: Repository<SalePaymentLine>,
): Promise<void> {
  const rows = await paymentRepo.find({ where: { saleDocumentId, isActive: true } });
  if (rows.length === 0) return;
  for (const row of rows) {
    row.isActive = false;
    row.deletedAt = new Date();
  }
  await paymentRepo.save(rows);
}
