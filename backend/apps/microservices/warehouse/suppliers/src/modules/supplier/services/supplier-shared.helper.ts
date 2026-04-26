import { NotFoundException } from '@nestjs/common';
import type { EntityManager, QueryRunner, Repository } from 'typeorm';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { CreateFinancialTransactionDto } from '../../financial-transaction/dto/create-financial-transaction.dto';
import type { FinancialTransaction } from '../../financial-transaction/entities/financial-transaction.entity';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import type { CreateSupplierPaymentDto } from '../dto/create-supplier-payment.dto';
import { Supplier } from '../entities/supplier.entity';

export async function attachSupplierBalances(params: {
  items: Supplier[];
  manager: EntityManager;
}): Promise<void> {
  const { items, manager } = params;
  const targets = items.filter((item) => item.financialAccountId);
  if (targets.length === 0) {
    return;
  }

  const accountIds = [...new Set(targets.map((item) => item.financialAccountId!))];
  const placeholders = accountIds.map((_, idx) => `$${idx + 1}`).join(', ');

  type Row = {
    accountId: number | string;
    currency: string;
    balance: number | string;
  };

  let rows: Row[] = [];
  try {
    rows = await manager.query<Row[]>(
      `
        SELECT
          ft.financial_account_id AS "accountId",
          ft.currency,
          COALESCE(
            SUM(
              CASE
                WHEN ft.direction = 'DEBIT' THEN ft.amount
                WHEN ft.direction = 'CREDIT' THEN -ft.amount
                ELSE 0
              END
            ),
            0
          ) AS balance
        FROM financial_transaction ft
        WHERE ft."isActive" = true
          AND ft.financial_account_id IN (${placeholders})
        GROUP BY ft.financial_account_id, ft.currency
        `,
      accountIds,
    );
  } catch {
    rows = [];
  }

  const byAccount = new Map<number, { uzs: number; usd: number; card: number }>();
  for (const row of rows) {
    const accountId = Number(row.accountId);
    const bucket = byAccount.get(accountId) ?? { uzs: 0, usd: 0, card: 0 };
    const amount = Number(row.balance);
    if (row.currency === 'UZS') {
      bucket.uzs = amount;
    }
    if (row.currency === 'USD') {
      bucket.usd = amount;
    }
    if (row.currency === 'CARD') {
      bucket.card = amount;
    }
    byAccount.set(accountId, bucket);
  }

  for (const item of items) {
    const bucket = item.financialAccountId
      ? byAccount.get(item.financialAccountId)
      : undefined;
    (item as Supplier & { balanceUzs?: number }).balanceUzs = bucket?.uzs ?? 0;
    (item as Supplier & { balanceUsd?: number }).balanceUsd = bucket?.usd ?? 0;
    (item as Supplier & { balanceCard?: number }).balanceCard = bucket?.card ?? 0;
  }
}

export async function getRequiredActiveSupplier(params: {
  id: number;
  manager: EntityManager;
}): Promise<Supplier> {
  const { id, manager } = params;
  const item = await manager
    .getRepository(Supplier)
    .findOne({ where: { id, isActive: true } });
  if (!item) {
    throw new NotFoundException('Ta`minotchi topilmadi');
  }
  return item;
}

export async function getOrEnsureSupplierFinancialAccountId(params: {
  supplier: Supplier;
  supplierRepo: Repository<Supplier>;
  financialAccountService: FinancialAccountService;
  qr?: QueryRunner;
}): Promise<number> {
  const { supplier, supplierRepo, financialAccountService, qr } = params;
  if (supplier.financialAccountId && supplier.financialAccountId > 0) {
    return supplier.financialAccountId;
  }

  const account = await financialAccountService.findOrCreate('supplier', supplier.id, qr);
  supplier.financialAccountId = account.id;
  const targetRepo = qr?.manager.getRepository(Supplier) ?? supplierRepo;
  await targetRepo.save(supplier);
  return account.id;
}

export async function createSupplierPaymentEntry(params: {
  supplier: Supplier;
  dto: CreateSupplierPaymentDto;
  supplierRepo: Repository<Supplier>;
  financialAccountService: FinancialAccountService;
  financialTransactionService: FinancialTransactionService;
  qr?: QueryRunner;
}): Promise<FinancialTransaction> {
  const {
    supplier,
    dto,
    supplierRepo,
    financialAccountService,
    financialTransactionService,
    qr,
  } = params;
  const financialAccountId = await getOrEnsureSupplierFinancialAccountId({
    supplier,
    supplierRepo,
    financialAccountService,
    qr,
  });
  const direction = dto.direction === 'DEBIT' ? 'DEBIT' : 'CREDIT';
  const payload: CreateFinancialTransactionDto = {
    financialAccountId,
    type: 'SUPPLIER_PAYMENT',
    direction,
    amount: dto.amount,
    currency: dto.currency,
    exchangeRate: dto.exchangeRate,
    paymentMethod: dto.paymentMethod,
    referenceId: supplier.id,
    referenceType: 'supplier_payment',
    transactionDate: dto.transactionDate ? new Date(dto.transactionDate) : new Date(),
    notes: dto.notes?.trim() || undefined,
  };

  return financialTransactionService.createEntry(payload, qr);
}

export async function generateSupplierPaymentDocumentNumber(
  repo: { createQueryBuilder: (alias: string) => any },
): Promise<string> {
  const year = new Date().getFullYear();
  const count = await repo
    .createQueryBuilder('sp')
    .where('EXTRACT(YEAR FROM sp."createdAt") = :year', { year })
    .getCount();
  return `SPM-${year}-${String(count + 1).padStart(4, '0')}`;
}
