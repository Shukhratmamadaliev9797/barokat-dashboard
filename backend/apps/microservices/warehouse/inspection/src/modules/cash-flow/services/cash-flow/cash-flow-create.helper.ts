import { BadRequestException } from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import { CreateFinancialTransactionDto } from '../../../financial-transaction/dto/create-financial-transaction.dto';
import { CreateCashFlowArgs } from './cash-flow.types';
import {
  buildNextCashFlowDocumentNumber,
  fixed2,
  fixed4,
  mapCurrencyByPaymentMethod,
  resolveCashFlowActorId,
  resolveCashFlowActorLabel,
  resolveUsdRateSnapshot,
} from './cash-flow.utils';

export async function createCashFlowDocument(
  args: CreateCashFlowArgs,
): Promise<number> {
  const {
    dto,
    actor,
    dataSource,
    docRepo,
    lineRepo,
    financialAccountService,
    financialTransactionService,
  } = args;
  const lines = dto.lines ?? [];
  if (lines.length === 0)
    throw new BadRequestException('Kamida bitta qator kerak');

  const actorLabel = resolveCashFlowActorLabel(actor);
  const ownerId = resolveCashFlowActorId(actor);
  const documentDate = dto.documentDate ?? new Date();
  const documentNumber = await buildNextCashFlowDocumentNumber(
    docRepo,
    documentDate,
  );
  const account = await financialAccountService.findOrCreate(
    'employee',
    ownerId,
  );

  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();
  try {
    const usdRateSnapshot = await resolveUsdRateSnapshot(qr.manager);
    const savedDoc = await qr.manager.getRepository(docRepo.target as any).save(
      docRepo.create({
        documentNumber,
        documentDate,
        status: 'confirmed',
        financialAccountId: account.id,
        branchId: dto.branchId,
        notes: dto.notes?.trim() || undefined,
        confirmedBy: actorLabel,
        usdRateSnapshot: fixed4(usdRateSnapshot),
        totalInUzs: '0.00',
        totalOutUzs: '0.00',
      }),
    );

    let totalInUzs = 0;
    let totalOutUzs = 0;
    for (const row of lines) {
      const action = row.action.trim();
      if (!action) {
        throw new BadRequestException(
          'Har bir qator uchun Amal kiritilishi shart',
        );
      }
      const amount = Number(row.amount);
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new BadRequestException(
          "Har bir qator uchun summa 0 dan katta bo'lishi shart",
        );
      }

      const direction = row.flowType === 'KIRIM' ? 'DEBIT' : 'CREDIT';
      const currency = mapCurrencyByPaymentMethod(row.paymentMethod);
      const exchangeRate =
        currency === 'USD'
          ? (await getCurrentExchangeRate(qr.manager, 'USD', 'UZS')).rate
          : 1;
      const notes =
        row.note?.trim() || `${action} (${savedDoc.documentNumber})`;

      const txPayload: CreateFinancialTransactionDto = {
        financialAccountId: account.id,
        type: 'ADJUSTMENT',
        direction,
        amount,
        currency,
        exchangeRate,
        paymentMethod: row.paymentMethod,
        branchId: dto.branchId,
        transactionDate: documentDate,
        notes,
      };
      const tx = await financialTransactionService.createEntry(txPayload, qr);

      const amountInUzs = Number(tx.amountInUzs ?? 0);
      if (direction === 'DEBIT') totalInUzs += amountInUzs;
      else totalOutUzs += amountInUzs;

      await qr.manager.getRepository(lineRepo.target as any).save(
        lineRepo.create({
          cashFlowDocumentId: savedDoc.id,
          action,
          paymentMethod: row.paymentMethod,
          flowType: row.flowType,
          amount: fixed2(amount),
          currency,
          exchangeRate: fixed4(Number(tx.exchangeRate ?? 1)),
          amountInUzs: fixed2(amountInUzs),
          note: row.note?.trim() || undefined,
          financialTransactionId: tx.id,
        }),
      );
    }

    savedDoc.totalInUzs = fixed2(totalInUzs);
    savedDoc.totalOutUzs = fixed2(totalOutUzs);
    await qr.manager.getRepository(docRepo.target as any).save(savedDoc);
    await qr.commitTransaction();
    return Number(savedDoc.id);
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}
