import { BadRequestException } from '@nestjs/common';
import { CreateFinancialTransactionDto } from '../../../financial-transaction/dto/create-financial-transaction.dto';
import { CancelCashFlowArgs, RemoveCashFlowArgs } from './cash-flow.types';
import { findCashFlowWithActiveLines } from './cash-flow.utils';

export async function cancelCashFlowDocument(
  args: CancelCashFlowArgs,
): Promise<number> {
  const {
    id,
    actor,
    dataSource,
    docRepo,
    lineRepo,
    financialTransactionService,
  } = args;
  const actorLabel =
    [actor?.name, actor?.surname]
      .map((value) => String(value ?? '').trim())
      .filter(Boolean)
      .join(' ') ||
    String(actor?.username ?? '').trim() ||
    String(actor?.id ?? '').trim() ||
    'system';
  const doc = await findCashFlowWithActiveLines(docRepo, lineRepo, id);
  if (doc.status === 'cancelled') {
    throw new BadRequestException('Hujjat allaqachon bekor qilingan');
  }

  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();
  try {
    for (const line of doc.lines ?? []) {
      const reverseDirection = line.flowType === 'KIRIM' ? 'CREDIT' : 'DEBIT';
      const txPayload: CreateFinancialTransactionDto = {
        financialAccountId: doc.financialAccountId,
        type: 'ADJUSTMENT',
        direction: reverseDirection,
        amount: Number(line.amount ?? 0),
        currency: line.currency,
        exchangeRate: Number(line.exchangeRate ?? 1),
        paymentMethod: line.paymentMethod,
        branchId: doc.branchId,
        transactionDate: new Date(),
        notes: `Kassa hujjati bekor qilindi (${doc.documentNumber})`,
      };
      await financialTransactionService.createEntry(txPayload, qr);
    }

    await qr.manager.getRepository(docRepo.target as any).update(
      { id, isActive: true },
      {
        status: 'cancelled',
        cancelledBy: actorLabel,
        updatedBy: actorLabel,
        updatedAt: new Date(),
      },
    );
    await qr.commitTransaction();
    return id;
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}

export async function removeCashFlowDocument(
  args: RemoveCashFlowArgs,
): Promise<void> {
  const { id, dataSource, docRepo, lineRepo, financialAccountService } = args;
  const doc = await findCashFlowWithActiveLines(docRepo, lineRepo, id);
  const affectedAccountIds = new Set<number>();
  if (Number.isInteger(doc.financialAccountId) && doc.financialAccountId > 0) {
    affectedAccountIds.add(doc.financialAccountId);
  }

  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();
  try {
    const lineRows = await qr.manager
      .getRepository(lineRepo.target as any)
      .createQueryBuilder('line')
      .select([
        'line.id AS id',
        'line.financialTransactionId AS "financialTransactionId"',
      ])
      .where('line.cashFlowDocumentId = :id', { id })
      .getRawMany<{
        id: number | string;
        financialTransactionId: number | string | null;
      }>();

    const txIds = Array.from(
      new Set(
        lineRows
          .map((row) => Number(row.financialTransactionId ?? 0))
          .filter((value) => Number.isInteger(value) && value > 0),
      ),
    );
    if (txIds.length > 0) {
      await qr.manager
        .createQueryBuilder()
        .delete()
        .from('financial_transaction')
        .where('id IN (:...txIds)', { txIds })
        .execute();
    }

    const reverseRows = await qr.manager.query<
      Array<{ id: number | string; financial_account_id: number | string }>
    >(
      `
      SELECT id, financial_account_id
      FROM financial_transaction
      WHERE "isActive" = true
        AND type = 'ADJUSTMENT'
        AND financial_account_id = $1
        AND (
          notes LIKE $2
          OR notes LIKE $3
          OR notes LIKE $4
        )
      `,
      [
        doc.financialAccountId,
        `Kassa hujjati bekor qilindi (${doc.documentNumber})%`,
        `Kassa hujjati o'chirildi (${doc.documentNumber})%`,
        `Kassa hujjati tahrirlandi: eski yozuv bekor qilindi (${doc.documentNumber})%`,
      ],
    );

    const reverseTxIds = Array.from(
      new Set(
        reverseRows
          .map((row) => Number(row.id ?? 0))
          .filter((value) => Number.isInteger(value) && value > 0),
      ),
    );
    for (const row of reverseRows) {
      const accountId = Number(row.financial_account_id ?? 0);
      if (Number.isInteger(accountId) && accountId > 0) {
        affectedAccountIds.add(accountId);
      }
    }
    if (reverseTxIds.length > 0) {
      await qr.manager
        .createQueryBuilder()
        .delete()
        .from('financial_transaction')
        .where('id IN (:...reverseTxIds)', { reverseTxIds })
        .execute();
    }

    await qr.manager
      .createQueryBuilder()
      .delete()
      .from(lineRepo.target as any)
      .where('cash_flow_document_id = :id', { id })
      .execute();
    await qr.manager
      .createQueryBuilder()
      .delete()
      .from(docRepo.target as any)
      .where('id = :id', { id })
      .execute();

    await qr.commitTransaction();
    await Promise.all(
      Array.from(affectedAccountIds).map((accountId) =>
        financialAccountService.invalidateBalanceCache(accountId),
      ),
    );
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}
