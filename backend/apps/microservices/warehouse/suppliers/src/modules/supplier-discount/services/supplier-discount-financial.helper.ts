import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { CreateFinancialTransactionDto } from '../../financial-transaction/dto/create-financial-transaction.dto';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { Supplier } from '../../supplier/entities/supplier.entity';
import { SupplierDiscount } from '../entities/supplier-discount.entity';

export type PurchaseReceiptRow = {
  id: number | string;
  supplier_id: number | string;
  document_number: string;
  warehouse_id?: number | string;
  purchase_currency?: string | null;
  exchange_rate?: string | number | null;
};

export async function getPurchaseReceiptForDiscount(params: {
  repo: Repository<SupplierDiscount>;
  id: number;
}): Promise<PurchaseReceiptRow> {
  const { repo, id } = params;
  const rows = await repo.manager.query<PurchaseReceiptRow[]>(
    `
      SELECT id, supplier_id, document_number, warehouse_id, purchase_currency, exchange_rate
      FROM purchase_receipt
      WHERE id = $1 AND "isActive" = true
      LIMIT 1
      `,
    [id],
  );
  if (!rows[0]) {
    throw new NotFoundException('Kirim hujjati topilmadi');
  }
  return rows[0];
}

export async function getOrEnsureSupplierAccountIdForDiscount(params: {
  supplier: Supplier;
  supplierRepo: Repository<Supplier>;
  financialAccountService: FinancialAccountService;
}): Promise<number> {
  const { supplier, supplierRepo, financialAccountService } = params;
  if (supplier.financialAccountId && supplier.financialAccountId > 0) {
    return supplier.financialAccountId;
  }
  const account = await financialAccountService.findOrCreate('supplier', supplier.id);
  supplier.financialAccountId = account.id;
  await supplierRepo.save(supplier);
  return account.id;
}

export async function postSupplierDiscountFinancialTransaction(params: {
  item: SupplierDiscount;
  supplier: Supplier;
  supplierRepo: Repository<Supplier>;
  financialAccountService: FinancialAccountService;
  financialTransactionService: FinancialTransactionService;
}): Promise<void> {
  const {
    item,
    supplier,
    supplierRepo,
    financialAccountService,
    financialTransactionService,
  } = params;
  const accountId = await getOrEnsureSupplierAccountIdForDiscount({
    supplier,
    supplierRepo,
    financialAccountService,
  });
  const amount = Number(item.discountAmount ?? 0);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new BadRequestException('Chegirma summasi noto‘g‘ri');
  }

  const currency =
    item.purchaseCurrency === 'USD'
      ? 'USD'
      : item.purchaseCurrency === 'CARD'
        ? 'CARD'
        : 'UZS';
  const payload: CreateFinancialTransactionDto = {
    financialAccountId: accountId,
    type: 'SUPPLIER_DISCOUNT',
    direction: 'CREDIT',
    amount,
    currency,
    exchangeRate: currency === 'USD' ? Number(item.exchangeRate ?? 0) || 1 : 1,
    paymentMethod:
      currency === 'USD' ? 'CASH_USD' : currency === 'CARD' ? 'CARD' : 'CASH_UZS',
    referenceId: item.id,
    referenceType: 'supplier_discount',
    transactionDate: item.discountDate ?? new Date(),
    notes: `Taminotchidan chegirma olish #${item.documentNumber}`,
  };
  await financialTransactionService.createEntry(payload);
}
