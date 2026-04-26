import { BadRequestException, NotFoundException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ExchangeRateResponseDto } from '../../dto/exchange-rate-response.dto';
import { ExchangeRate } from '../../entities/exchange-rate.entity';
import {
  fixed4,
  normalizeCurrency,
  round4,
  toIso,
} from './exchange-rate.utils';

export async function updateCurrentExchangeRate(args: {
  dataSource: DataSource;
  repo: Repository<ExchangeRate>;
  userId: string;
  username?: string;
  rate: number;
  baseCurrency?: string;
  quoteCurrency?: string;
}): Promise<ExchangeRateResponseDto> {
  const baseCurrency = normalizeCurrency(args.baseCurrency ?? 'USD');
  const quoteCurrency = normalizeCurrency(args.quoteCurrency ?? 'UZS');

  const qr = args.dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    const pairRows = await qr.manager.find(ExchangeRate, {
      where: { isActive: true, baseCurrency, quoteCurrency },
      order: { effectiveAt: 'DESC', id: 'DESC' },
    });

    if (pairRows.length > 0) {
      const now = new Date();
      for (const row of pairRows) {
        row.isActive = false;
        row.deletedAt = now;
        row.deletedBy = args.userId;
        row.updatedBy = args.userId;
      }
      await qr.manager.save(pairRows);
    }

    const now = new Date();
    const created = qr.manager.create(ExchangeRate, {
      baseCurrency,
      quoteCurrency,
      rate: fixed4(args.rate),
      effectiveAt: now,
      source: 'manual',
      note: undefined,
      createdBy: args.userId,
      updatedBy: args.userId,
      isActive: true,
    });
    const saved = await qr.manager.save(created);
    await qr.commitTransaction();

    return {
      id: saved.id,
      baseCurrency,
      quoteCurrency,
      rate: round4(args.rate),
      effectiveAt: saved.effectiveAt.toISOString(),
      changedByUserId: args.userId,
      changedByUserName: args.username?.trim() || args.userId,
      changedAt: saved.createdAt.toISOString(),
    };
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}

export async function removeExchangeRateById(args: {
  dataSource: DataSource;
  id: number;
  userId: string;
}): Promise<ExchangeRateResponseDto> {
  if (!Number.isInteger(args.id) || args.id <= 0) {
    throw new NotFoundException('Exchange rate not found');
  }

  const qr = args.dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    const target = await qr.manager.findOne(ExchangeRate, {
      where: { id: args.id },
    });
    if (!target) throw new NotFoundException('Exchange rate not found');

    if (target.isActive) {
      const replacement = await qr.manager
        .createQueryBuilder(ExchangeRate, 'er')
        .where('er.id <> :id', { id: target.id })
        .andWhere('er.baseCurrency = :baseCurrency', {
          baseCurrency: target.baseCurrency,
        })
        .andWhere('er.quoteCurrency = :quoteCurrency', {
          quoteCurrency: target.quoteCurrency,
        })
        .orderBy('er.effectiveAt', 'DESC')
        .addOrderBy('er.id', 'DESC')
        .getOne();

      if (!replacement) {
        throw new BadRequestException(
          "Joriy kursni o'chirib bo'lmaydi: avval yangi kurs kiriting.",
        );
      }

      replacement.isActive = true;
      replacement.deletedAt = undefined;
      replacement.deletedBy = undefined;
      replacement.updatedBy = args.userId;
      await qr.manager.save(replacement);
    }

    await qr.manager.delete(ExchangeRate, { id: target.id });
    await qr.commitTransaction();

    return {
      id: target.id,
      baseCurrency: target.baseCurrency,
      quoteCurrency: target.quoteCurrency,
      rate: round4(Number(target.rate ?? 0)),
      effectiveAt: toIso(target.effectiveAt),
      changedByUserId: target.createdBy ?? null,
      changedByUserName: target.createdBy ?? null,
      changedAt: toIso(target.createdAt),
    };
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}
