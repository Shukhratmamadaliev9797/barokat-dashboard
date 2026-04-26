import { Logger } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import {
  createPurchaseReceiptLedgerEntryIfAvailable,
  resolveWarehouseExpenseAccountIdIfAvailable,
} from '../helpers/purchase-receipt-ledger.helper';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';

export async function createPurchaseReceiptConfirmLedgerEntries(params: {
  qr: ReturnType<DataSource['createQueryRunner']>;
  logger: Logger;
  userId: string;
  id: number;
  doc: PurchaseReceipt;
  supplierDebtAmount: number;
  supplierPaymentAmount: number;
  warehouseExtraAmount: number;
}): Promise<void> {
  const {
    qr,
    logger,
    userId,
    id,
    doc,
    supplierDebtAmount,
    supplierPaymentAmount,
    warehouseExtraAmount,
  } = params;

  await createPurchaseReceiptLedgerEntryIfAvailable({
    qr,
    logger,
    userId,
    receiptId: id,
    supplierId: doc.supplierId,
    purchaseCurrency: doc.purchaseCurrency,
    exchangeRate: doc.exchangeRate,
    transactionDate: doc.createdAt,
    documentNumber: doc.documentNumber,
    amount: supplierDebtAmount,
    type: 'KIRIM',
    direction: 'DEBIT',
    notes: `Tovar kirimi #${doc.documentNumber} tasdiqlandi`,
  });
  await createPurchaseReceiptLedgerEntryIfAvailable({
    qr,
    logger,
    userId,
    receiptId: id,
    supplierId: doc.supplierId,
    purchaseCurrency: doc.purchaseCurrency,
    exchangeRate: doc.exchangeRate,
    transactionDate: doc.createdAt,
    documentNumber: doc.documentNumber,
    amount: supplierPaymentAmount,
    type: 'SUPPLIER_PAYMENT',
    direction: 'CREDIT',
    paymentMethod: doc.supplierPaymentMethod as any,
    notes: `Taminotchiga to'lov #${doc.documentNumber} (kirim bo'yicha oldindan to'lov)`,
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
    receiptId: id,
    financialAccountId: warehouseExpenseAccountId,
    purchaseCurrency: doc.purchaseCurrency,
    exchangeRate: doc.exchangeRate,
    transactionDate: doc.createdAt,
    documentNumber: doc.documentNumber,
    amount: warehouseExtraAmount,
    type: 'KIRIM',
    direction: 'DEBIT',
    notes: `Kirim #${doc.documentNumber} qo'shimcha xarajati`,
  });
}
