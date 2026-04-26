import { BadRequestException, NotFoundException } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { BranchPaymentItemDto } from '../../dto/branch-payment-response.dto';
import { CreateBranchPaymentDto } from '../../dto/create-branch-payment.dto';
import {
  OriginalBranchPaymentRow,
  currencyToPaymentType,
} from './branch-payment.types';

export async function getOriginalBranchPayment(
  manager: EntityManager,
  paymentId: number,
): Promise<OriginalBranchPaymentRow> {
  const originalRows = await manager.query<Array<OriginalBranchPaymentRow>>(
    `
    SELECT
      ft.financial_account_id AS "accountId",
      ft.amount,
      ft.currency,
      ft.exchange_rate AS "exchangeRate",
      ft.amount_in_uzs AS "amountInUzs",
      ft.payment_method AS "paymentMethod",
      ft.transaction_date AS "transactionDate",
      ft.notes,
      ft.branch_id AS "branchId",
      fa.owner_type AS "ownerType",
      fa.owner_id AS "ownerId"
    FROM financial_transaction ft
    JOIN financial_account fa ON fa.id = ft.financial_account_id
    WHERE ft.id = $1
      AND ft."isActive" = true
      AND ft.reference_type = 'branch_payment'
    FOR UPDATE
    LIMIT 1
    `,
    [paymentId],
  );
  const original = originalRows[0];
  if (!original) {
    throw new NotFoundException(
      "To'lov topilmadi: id bo'yicha faol branch_payment yozuvi yo'q",
    );
  }
  if (String(original.ownerType ?? '').toLowerCase() !== 'branch') {
    throw new BadRequestException("To'lov branch hisobiga tegishli emas");
  }
  return original;
}

export async function findLatestMatchingBranchPayment(
  manager: EntityManager,
  dto: CreateBranchPaymentDto,
): Promise<BranchPaymentItemDto | null> {
  const branchId = Number(dto.branchId);
  if (!Number.isInteger(branchId) || branchId <= 0) return null;
  const amount = Number(dto.amount ?? 0);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const currency =
    dto.paymentType === 'DOLLAR'
      ? 'USD'
      : dto.paymentType === 'KARTA'
        ? 'CARD'
        : 'UZS';

  const notes = dto.notes?.trim() || null;

  const rows = await manager.query<
    Array<{
      id: number | string;
      branchId: number | string;
      branchName: string | null;
      currency: string;
      amount: string | number;
      transactionDate: string;
      notes: string | null;
      status: string;
    }>
  >(
    `
    SELECT
      ft.id,
      fa.owner_id AS "branchId",
      b.name AS "branchName",
      ft.currency,
      ft.amount,
      ft.transaction_date AS "transactionDate",
      ft.notes,
      CASE
        WHEN EXISTS (
          SELECT 1
          FROM financial_transaction ft_rev
          WHERE ft_rev."isActive" = true
            AND ft_rev.reference_type = 'branch_payment_reversal'
            AND ft_rev.reference_id = ft.id
        )
          THEN 'cancelled'
        ELSE 'active'
      END AS status
    FROM financial_transaction ft
    JOIN financial_account fa ON fa.id = ft.financial_account_id
    LEFT JOIN branch b ON b.id = fa.owner_id
    WHERE ft."isActive" = true
      AND ft.reference_type = 'branch_payment'
      AND fa.owner_type = 'branch'
      AND fa.owner_id = $1
      AND ft.currency = $2
      AND ft.amount = $3
      AND COALESCE(ft.notes, '') = COALESCE($4, '')
      AND ft."createdAt" >= NOW() - INTERVAL '2 minutes'
    ORDER BY ft.id DESC
    LIMIT 1
    `,
    [branchId, currency, amount.toFixed(2), notes],
  );

  const row = rows[0];
  if (!row) return null;
  return {
    id: Number(row.id),
    branchId: Number(row.branchId),
    branchName: String(row.branchName ?? `Fillial #${row.branchId}`),
    paymentType: currencyToPaymentType(row.currency),
    amount: Number(row.amount ?? 0),
    documentNumber:
      `BPM-${new Date(row.transactionDate ?? Date.now()).getFullYear()}-${String(row.id).padStart(4, '0')}`,
    transactionDate: String(row.transactionDate ?? new Date().toISOString()),
    notes: row.notes ?? null,
    status:
      String(row.status ?? '').toLowerCase() === 'cancelled'
        ? 'cancelled'
        : 'active',
  };
}

export async function ensureBranchPaymentNotReversed(
  manager: EntityManager,
  paymentId: number,
): Promise<void> {
  const alreadyReversed = await manager.query<Array<{ id: number | string }>>(
    `
    SELECT id
    FROM financial_transaction
    WHERE "isActive" = true
      AND reference_type = 'branch_payment_reversal'
      AND reference_id = $1
    LIMIT 1
    `,
    [paymentId],
  );
  if (alreadyReversed.length > 0) {
    throw new BadRequestException("To'lov allaqachon bekor qilingan");
  }
}
