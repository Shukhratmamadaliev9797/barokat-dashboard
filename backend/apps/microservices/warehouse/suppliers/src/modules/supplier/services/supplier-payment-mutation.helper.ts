import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { EntityTarget } from 'typeorm';
import { FinancialTransaction } from '../../financial-transaction/entities/financial-transaction.entity';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { Supplier } from '../entities/supplier.entity';
import type { CreateSupplierPaymentDto } from '../dto/create-supplier-payment.dto';
import type { UpdateSupplierPaymentDto } from '../dto/update-supplier-payment.dto';
import type { SupplierPayment } from '../entities/supplier-payment.entity';
import { generateSupplierPaymentDocumentNumber } from './supplier-shared.helper';

export async function updateSupplierPayment(params: {
  paymentId: number;
  dto: UpdateSupplierPaymentDto;
  manager: {
    transaction: <T>(
      runInTransaction: (manager: any) => Promise<T>,
    ) => Promise<T>;
  };
  financialAccountService: FinancialAccountService;
  getRequiredActiveSupplier: (id: number, manager: any) => Promise<Supplier>;
  createSupplierPaymentEntry: (
    supplier: Supplier,
    dto: CreateSupplierPaymentDto,
    qr?: any,
  ) => Promise<FinancialTransaction>;
  supplierPaymentRepo: {
    target: EntityTarget<SupplierPayment>;
  };
}): Promise<FinancialTransaction> {
  const {
    paymentId,
    dto,
    manager,
    financialAccountService,
    getRequiredActiveSupplier,
    createSupplierPaymentEntry,
    supplierPaymentRepo,
  } = params;

  if (!Number.isInteger(paymentId) || paymentId <= 0) {
    throw new BadRequestException('paymentId must be a positive integer');
  }

  return manager.transaction(async (txManager) => {
    const txSupplierPaymentRepo = txManager.getRepository(
      supplierPaymentRepo.target,
    ) as {
      create: (input: Partial<SupplierPayment>) => SupplierPayment;
      save: (entity: SupplierPayment) => Promise<SupplierPayment>;
      createQueryBuilder: (alias: string) => any;
    };

    const existingDoc = await txSupplierPaymentRepo
      .createQueryBuilder('sp')
      .where('sp.id = :paymentId', { paymentId })
      .andWhere('sp."isActive" = true')
      .setLock('pessimistic_write')
      .getOne();
    if (!existingDoc) {
      throw new NotFoundException("To'lov topilmadi");
    }

    let oldAccountId = 0;
    if (
      Number.isInteger(Number(existingDoc.financialTransactionId)) &&
      Number(existingDoc.financialTransactionId) > 0
    ) {
      const existingRows = (await txManager.query(
        `
          SELECT
            financial_account_id AS "accountId"
          FROM financial_transaction
          WHERE id = $1
            AND "isActive" = true
            AND type = 'SUPPLIER_PAYMENT'
            AND reference_type = 'supplier_payment'
          FOR UPDATE
          LIMIT 1
          `,
        [Number(existingDoc.financialTransactionId)],
      )) as Array<{ accountId: number | string }>;
      oldAccountId = Number(existingRows[0]?.accountId ?? 0);

      await txManager
        .createQueryBuilder()
        .delete()
        .from(FinancialTransaction)
        .where('id = :paymentId', {
          paymentId: Number(existingDoc.financialTransactionId),
        })
        .andWhere('"isActive" = true')
        .andWhere(`type = 'SUPPLIER_PAYMENT'`)
        .andWhere(`reference_type = 'supplier_payment'`)
        .execute();
    }

    if (Number.isInteger(oldAccountId) && oldAccountId > 0) {
      await financialAccountService.invalidateBalanceCache(oldAccountId);
    }

    const supplier = await getRequiredActiveSupplier(Number(dto.supplierId), txManager);
    const createdTx = await createSupplierPaymentEntry(
      supplier,
      dto,
      txManager.queryRunner ?? undefined,
    );

    if (existingDoc) {
      if (!existingDoc.documentNumber) {
        existingDoc.documentNumber =
          await generateSupplierPaymentDocumentNumber(txSupplierPaymentRepo);
      }
      existingDoc.supplierId = supplier.id;
      existingDoc.financialTransactionId = createdTx.id;
      existingDoc.direction = createdTx.direction;
      existingDoc.amount = createdTx.amount;
      existingDoc.currency = createdTx.currency;
      existingDoc.exchangeRate = createdTx.exchangeRate;
      existingDoc.paymentMethod = createdTx.paymentMethod;
      existingDoc.paymentDate = createdTx.transactionDate;
      existingDoc.transactionDate = createdTx.transactionDate;
      existingDoc.notes = createdTx.notes;
      await txSupplierPaymentRepo.save(existingDoc);
    } else {
      const documentNumber =
        await generateSupplierPaymentDocumentNumber(txSupplierPaymentRepo);
      await txSupplierPaymentRepo.save(
        txSupplierPaymentRepo.create({
          documentNumber,
          supplierId: supplier.id,
          financialTransactionId: createdTx.id,
          direction: createdTx.direction,
          amount: createdTx.amount,
          currency: createdTx.currency,
          exchangeRate: createdTx.exchangeRate,
          paymentMethod: createdTx.paymentMethod,
          paymentDate: createdTx.transactionDate,
          transactionDate: createdTx.transactionDate,
          notes: createdTx.notes,
        }),
      );
    }

    return createdTx;
  });
}

export async function deleteSupplierPayment(params: {
  paymentId: number;
  manager: {
    transaction: <T>(
      runInTransaction: (manager: any) => Promise<T>,
    ) => Promise<T>;
  };
  financialAccountService: FinancialAccountService;
  supplierPaymentRepo: {
    target: EntityTarget<SupplierPayment>;
  };
}): Promise<void> {
  const { paymentId, manager, financialAccountService, supplierPaymentRepo } = params;
  if (!Number.isInteger(paymentId) || paymentId <= 0) {
    throw new BadRequestException('paymentId must be a positive integer');
  }

  const affectedAccountIds = new Set<number>();
  await manager.transaction(async (txManager) => {
    const txSupplierPaymentRepo = txManager.getRepository(
      supplierPaymentRepo.target,
    ) as {
      createQueryBuilder: (alias: string) => any;
    };

    const existingDoc = await txSupplierPaymentRepo
      .createQueryBuilder('sp')
      .where('sp.id = :paymentId', { paymentId })
      .andWhere('sp."isActive" = true')
      .setLock('pessimistic_write')
      .getOne();
    if (!existingDoc) {
      throw new NotFoundException("To'lov topilmadi");
    }

    if (
      Number.isInteger(Number(existingDoc.financialTransactionId)) &&
      Number(existingDoc.financialTransactionId) > 0
    ) {
      const existingRows = (await txManager.query(
        `
          SELECT
            financial_account_id AS "accountId"
          FROM financial_transaction
          WHERE id = $1
            AND "isActive" = true
            AND type = 'SUPPLIER_PAYMENT'
            AND reference_type = 'supplier_payment'
          FOR UPDATE
          LIMIT 1
          `,
        [Number(existingDoc.financialTransactionId)],
      )) as Array<{ accountId: number | string }>;
      const accountId = Number(existingRows[0]?.accountId ?? 0);
      if (Number.isInteger(accountId) && accountId > 0) {
        affectedAccountIds.add(accountId);
      }

      await txManager
        .createQueryBuilder()
        .delete()
        .from(FinancialTransaction)
        .where('id = :paymentId', {
          paymentId: Number(existingDoc.financialTransactionId),
        })
        .andWhere('"isActive" = true')
        .andWhere(`type = 'SUPPLIER_PAYMENT'`)
        .andWhere(`reference_type = 'supplier_payment'`)
        .execute();
    }

    await txManager
      .createQueryBuilder()
      .delete()
      .from(supplierPaymentRepo.target)
      .where('id = :paymentId', { paymentId })
      .andWhere('"isActive" = true')
      .execute();
  });

  await Promise.all(
    Array.from(affectedAccountIds).map((accountId) =>
      financialAccountService.invalidateBalanceCache(accountId),
    ),
  );
}
