import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import { Supplier } from '../../supplier/entities/supplier.entity';
import type { CreateFinancialTransactionDto } from '../../financial-transaction/dto/create-financial-transaction.dto';
import type { SupplierReturn } from '../entities/supplier-return.entity';
import type { SupplierReturnServiceDeps } from './supplier-return.service.types';

export function mapSupplierReturnFinancialByPaymentType(
  paymentType: string,
  exchangeRateRaw?: string,
): {
  currency: 'UZS' | 'CARD' | 'USD';
  paymentMethod: 'CASH_UZS' | 'CARD' | 'CASH_USD';
  exchangeRate: number;
} {
  if (paymentType === 'SOM') {
    return { currency: 'UZS', paymentMethod: 'CASH_UZS', exchangeRate: 1 };
  }
  if (paymentType === 'KARTA') {
    return { currency: 'CARD', paymentMethod: 'CARD', exchangeRate: 1 };
  }

  const exchangeRate = Number(exchangeRateRaw ?? 0);
  if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
    throw new BadRequestException("Dollar to'lovi uchun kurs kiriting");
  }

  return { currency: 'USD', paymentMethod: 'CASH_USD', exchangeRate };
}

export async function getOrEnsureSupplierAccountId(params: {
  supplier: Supplier;
  deps: SupplierReturnServiceDeps;
  qr?: QueryRunner;
}): Promise<number> {
  const { supplier, deps, qr } = params;
  if (supplier.financialAccountId && supplier.financialAccountId > 0) {
    return supplier.financialAccountId;
  }

  const account = await deps.financialAccountService.findOrCreate(
    'supplier',
    supplier.id,
    qr,
  );
  supplier.financialAccountId = account.id;

  const targetRepo = qr?.manager.getRepository(Supplier) ?? deps.supplierRepo;
  await targetRepo.save(supplier);
  return account.id;
}

export async function postSupplierReturnFinancialTransaction(params: {
  item: SupplierReturn;
  supplier: Supplier;
  deps: SupplierReturnServiceDeps;
  qr?: QueryRunner;
}): Promise<void> {
  const { item, supplier, deps, qr } = params;
  const accountId = await getOrEnsureSupplierAccountId({ supplier, deps, qr });
  const amount = Number(item.totalAmount ?? 0);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new BadRequestException('Hujjat summasi noto‘g‘ri');
  }

  const transaction = mapSupplierReturnFinancialByPaymentType(
    item.paymentType,
    item.exchangeRate,
  );

  const payload: CreateFinancialTransactionDto = {
    financialAccountId: accountId,
    type: 'SUPPLIER_PAYMENT',
    direction: 'CREDIT',
    amount,
    currency: transaction.currency,
    exchangeRate: transaction.exchangeRate,
    paymentMethod: transaction.paymentMethod,
    referenceId: item.id,
    referenceType: 'supplier_return',
    transactionDate: item.returnDate ?? new Date(),
    notes: `Taminotchiga tovar qaytarish #${item.documentNumber} tasdiqlandi`,
  };

  await deps.financialTransactionService.createEntry(payload, qr);
}
