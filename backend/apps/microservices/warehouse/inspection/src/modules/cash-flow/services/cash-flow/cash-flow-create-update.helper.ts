import { BadRequestException } from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import { CreateFinancialTransactionDto } from '../../../financial-transaction/dto/create-financial-transaction.dto';
import { UpdateCashFlowArgs } from './cash-flow.types';
import {
  findCashFlowWithActiveLines,
  fixed2,
  fixed4,
  mapCurrencyByPaymentMethod,
  resolveCashFlowActorLabel,
  resolveUsdRateSnapshot,
} from './cash-flow.utils';

export async function updateCashFlowDocument(
  args: UpdateCashFlowArgs,
): Promise<number> {
  const {
    id,
    dto,
    actor,
    dataSource,
    docRepo,
    lineRepo,
    financialTransactionService,
  } = args;
  const lines = dto.lines ?? [];
  if (lines.length === 0)
    throw new BadRequestException('Kamida bitta qator kerak');

  const actorLabel = resolveCashFlowActorLabel(actor);
  const doc = await findCashFlowWithActiveLines(docRepo, lineRepo, id);
  if (doc.status !== 'confirmed') {
    throw new BadRequestException(
      'Faqat tasdiqlangan hujjatni tahrirlash mumkin',
    );
  }
  if (
    !Number.isInteger(doc.financialAccountId) ||
    doc.financialAccountId <= 0
  ) {
    throw new BadRequestException("Hujjatga bog'langan hisob topilmadi");
  }

  const documentDate = dto.documentDate ?? doc.documentDate ?? new Date();
  const branchId = dto.branchId ?? doc.branchId ?? undefined;

  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();
  try {
    const usdRateSnapshot = await resolveUsdRateSnapshot(qr.manager);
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
        branchId: doc.branchId ?? undefined,
        transactionDate: new Date(),
        notes: `Kassa hujjati tahrirlandi: eski yozuv bekor qilindi (${doc.documentNumber})`,
      };
      await financialTransactionService.createEntry(txPayload, qr);
    }

    await qr.manager.getRepository(lineRepo.target as any).update(
      { cashFlowDocumentId: id, isActive: true },
      {
        isActive: false,
        deletedAt: new Date(),
        deletedBy: actorLabel,
        updatedBy: actorLabel,
        updatedAt: new Date(),
      },
    );

    let totalInUzs = 0;
    let totalOutUzs = 0;
    for (const row of lines) {
      const action = row.action.trim();
      if (!action) {
        throw new BadRequestException(
          'Har bir qator uchun Asos kiritilishi shart',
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
      const notes = row.note?.trim() || `${action} (${doc.documentNumber})`;

      const txPayload: CreateFinancialTransactionDto = {
        financialAccountId: doc.financialAccountId,
        type: 'ADJUSTMENT',
        direction,
        amount,
        currency,
        exchangeRate,
        paymentMethod: row.paymentMethod,
        branchId,
        transactionDate: documentDate,
        notes,
      };
      const tx = await financialTransactionService.createEntry(txPayload, qr);

      const amountInUzs = Number(tx.amountInUzs ?? 0);
      if (direction === 'DEBIT') totalInUzs += amountInUzs;
      else totalOutUzs += amountInUzs;

      await qr.manager.getRepository(lineRepo.target as any).save(
        lineRepo.create({
          cashFlowDocumentId: doc.id,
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

    await qr.manager.getRepository(docRepo.target as any).update(
      { id: doc.id, isActive: true },
      {
        documentDate,
        branchId,
        notes: dto.notes?.trim() || undefined,
        usdRateSnapshot: fixed4(usdRateSnapshot),
        totalInUzs: fixed2(totalInUzs),
        totalOutUzs: fixed2(totalOutUzs),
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
