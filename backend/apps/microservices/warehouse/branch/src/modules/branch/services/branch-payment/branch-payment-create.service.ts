import { BadRequestException, NotFoundException } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { BranchPaymentItemDto } from '../../dto/branch-payment-response.dto';
import { CreateBranchPaymentDto } from '../../dto/create-branch-payment.dto';
import { ensureBranchFinancialAccountId } from './branch-payment-account.service';
import {
  generateBranchPaymentDocumentNumber,
  hasBranchPaymentTable,
} from './branch-payment-document-number.helper';
import { mapPaymentType } from './branch-payment.types';

export async function createBranchPaymentWithManager(
  manager: EntityManager,
  dto: CreateBranchPaymentDto,
): Promise<BranchPaymentItemDto> {
  const branchId = Number(dto.branchId);
  if (!Number.isInteger(branchId) || branchId <= 0) {
    throw new BadRequestException('branchId must be a positive integer');
  }

  const branchRows = await manager.query<
    Array<{ id: number | string; name: string | null }>
  >(
    `
    SELECT id, name
    FROM branch
    WHERE id = $1
      AND "isActive" = true
    LIMIT 1
    `,
    [branchId],
  );
  const branch = branchRows[0];
  if (!branch) throw new NotFoundException('Fillial topilmadi');

  const accountId = await ensureBranchFinancialAccountId(branchId, manager);

  const amount = Number(dto.amount ?? 0);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new BadRequestException('amount must be greater than 0');
  }

  const mapped = mapPaymentType(dto.paymentType, dto.exchangeRate);
  let documentNumber = await generateBranchPaymentDocumentNumber(manager);
  const transactionDate = dto.transactionDate
    ? new Date(dto.transactionDate)
    : new Date();
  if (Number.isNaN(transactionDate.getTime())) {
    throw new BadRequestException('transactionDate must be a valid date');
  }

  const inserted = await manager.query<Array<{ id: number | string }>>(
    `
    INSERT INTO financial_transaction
      (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
       payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
       "isActive", "createdAt", "updatedAt")
    VALUES
      ($1, 'ADJUSTMENT', 'CREDIT', $2, $3, $4, $5,
       $6, $7, 'branch_payment', $7, $8, $9,
       true, NOW(), NOW())
    RETURNING id
    `,
    [
      accountId,
      amount.toFixed(2),
      mapped.currency,
      mapped.exchangeRate.toFixed(4),
      (amount * mapped.exchangeRate).toFixed(2),
      mapped.paymentMethod,
      branchId,
      transactionDate.toISOString(),
      dto.notes?.trim() || null,
    ],
  );
  const createdId = Number(inserted[0]?.id ?? 0);
  if (!createdId) throw new BadRequestException("To'lov yaratib bo'lmadi");

  if (!documentNumber || !documentNumber.trim()) {
    documentNumber = `BPM-${transactionDate.getFullYear()}-${String(createdId).padStart(4, '0')}`;
  }

  if (await hasBranchPaymentTable(manager)) {
    await manager.query(
      `
      INSERT INTO branch_payment
        (branch_id, financial_transaction_id, document_number, payment_type, amount, currency, exchange_rate,
         payment_method, transaction_date, notes, status,
         "isActive", "createdAt", "updatedAt")
      VALUES
        ($1, $2, $3, $4, $5, $6, $7,
         $8, $9, $10, 'active',
         true, NOW(), NOW())
      `,
      [
        branchId,
        createdId,
        documentNumber,
        dto.paymentType,
        amount.toFixed(2),
        mapped.currency,
        mapped.exchangeRate.toFixed(4),
        mapped.paymentMethod,
        transactionDate.toISOString(),
        dto.notes?.trim() || null,
      ],
    );
  }

  return {
    id: createdId,
    branchId,
    branchName: String(branch.name ?? `Fillial #${branchId}`),
    paymentType: dto.paymentType,
    amount,
    documentNumber,
    transactionDate: transactionDate.toISOString(),
    notes: dto.notes?.trim() || null,
    status: 'active',
  };
}
