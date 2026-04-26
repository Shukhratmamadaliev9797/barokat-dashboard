import { Logger } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import {
  calculatePurchaseReceiptExtraCostTotal,
  calculatePurchaseReceiptSupplierSubtotal,
  calculatePurchaseReceiptTotal,
  createPurchaseReceiptLedgerEntryIfAvailable,
  resolveWarehouseExpenseAccountIdIfAvailable,
} from '../helpers/purchase-receipt-ledger.helper';

export async function recreatePurchaseReceiptLedgerAfterStockSync(params: {
  qr: ReturnType<DataSource['createQueryRunner']>;
  userId: string;
  doc: PurchaseReceipt;
  purchaseReceiptId: number;
  lines: PurchaseReceiptLine[];
  logger: Logger;
}): Promise<void> {
  const { qr, userId, doc, purchaseReceiptId, lines, logger } = params;
  const totalAmount = calculatePurchaseReceiptTotal(lines);
  const supplierSubtotal = calculatePurchaseReceiptSupplierSubtotal(lines);
  const extraCostAmount = calculatePurchaseReceiptExtraCostTotal(
    lines,
    doc.totalExtraCost,
  );
  const supplierAmount = Number(
    Math.max(0, Math.min(totalAmount, supplierSubtotal || totalAmount)).toFixed(2),
  );
  const supplierPaymentAmount = Number(
    Math.max(0, Math.min(supplierAmount, Number(doc.supplierPaymentAmount ?? 0))).toFixed(2),
  );
  const supplierDebtAmount = Number(
    Math.max(0, supplierAmount - supplierPaymentAmount).toFixed(2),
  );
  const warehouseExtraAmount = Number(
    Math.max(0, Math.min(totalAmount - supplierAmount, extraCostAmount)).toFixed(2),
  );

  await createPurchaseReceiptLedgerEntryIfAvailable({
    qr,
    logger,
    userId,
    receiptId: purchaseReceiptId,
    supplierId: doc.supplierId,
    purchaseCurrency: doc.purchaseCurrency,
    exchangeRate: doc.exchangeRate,
    transactionDate: doc.createdAt ?? new Date(),
    documentNumber: doc.documentNumber,
    amount: supplierDebtAmount,
    type: 'KIRIM',
    direction: 'DEBIT',
    notes: `Tovar kirimi #${doc.documentNumber} tahrirlandi`,
  });
  await createPurchaseReceiptLedgerEntryIfAvailable({
    qr,
    logger,
    userId,
    receiptId: purchaseReceiptId,
    supplierId: doc.supplierId,
    purchaseCurrency: doc.purchaseCurrency,
    exchangeRate: doc.exchangeRate,
    transactionDate: doc.createdAt ?? new Date(),
    documentNumber: doc.documentNumber,
    amount: supplierPaymentAmount,
    type: 'SUPPLIER_PAYMENT',
    direction: 'CREDIT',
    notes: `Taminotchiga to'lov #${doc.documentNumber} (kirim tahriri)`,
  });

  if (warehouseExtraAmount <= 0) return;
  const warehouseExpenseAccountId = await resolveWarehouseExpenseAccountIdIfAvailable({
    qr,
    logger,
    userId,
  });
  if (!warehouseExpenseAccountId) return;

  await createPurchaseReceiptLedgerEntryIfAvailable({
    qr,
    logger,
    userId,
    receiptId: purchaseReceiptId,
    financialAccountId: warehouseExpenseAccountId,
    purchaseCurrency: doc.purchaseCurrency,
    exchangeRate: doc.exchangeRate,
    transactionDate: doc.createdAt ?? new Date(),
    documentNumber: doc.documentNumber,
    amount: warehouseExtraAmount,
    type: 'KIRIM',
    direction: 'DEBIT',
    notes: `Kirim #${doc.documentNumber} qo'shimcha xarajati (tahrir)`,
  });
}
