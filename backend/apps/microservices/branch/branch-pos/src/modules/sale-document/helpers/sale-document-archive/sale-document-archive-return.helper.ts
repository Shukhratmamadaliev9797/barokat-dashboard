import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { SaleDocumentLine } from '../../entities/sale-document-line.entity';
import { SaleDocument } from '../../entities/sale-document.entity';
import { insertInventoryMovement, toInt } from '../sale-document-posting-support.helper';
import {
  ARCHIVE_RELEASE_PREFIX,
  ARCHIVE_RESERVE_PREFIX,
  type ArchiveMovementRow,
} from './sale-document-archive.constants';

export async function returnArchivedSaleDocument(params: {
  id: number;
  userId: string;
  note?: string;
  dataSource: DataSource;
  findOne: (id: number) => Promise<SaleDocument>;
}): Promise<SaleDocument> {
  const { id, userId, note, dataSource, findOne } = params;
  const normalizedNote = note?.trim();
  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();
  try {
    const docRepo = qr.manager.getRepository(SaleDocument);
    const lineRepo = qr.manager.getRepository(SaleDocumentLine);
    const doc = await docRepo
      .createQueryBuilder('sd')
      .setLock('pessimistic_write')
      .where('sd.id = :id', { id })
      .andWhere('sd."isActive" = true')
      .getOne();
    if (!doc) throw new NotFoundException('Sale document not found');
    if (doc.status !== 'archived') {
      throw new BadRequestException('Only archived documents can be returned to stock');
    }

    const movements = (await qr.query(
      `SELECT
         book_variant_id AS "bookVariantId",
         source_line_id AS "sourceLineId",
         batch_id AS "batchId",
         quantity,
         unit_cost AS "unitCost",
         amount_in_uzs AS "amountInUzs"
       FROM inventory_movement
       WHERE source_type = 'sale'
         AND source_id = $1
         AND direction = 'OUT'
         AND COALESCE(notes, '') LIKE $2
       ORDER BY id ASC
       FOR UPDATE`,
      [id, `${ARCHIVE_RESERVE_PREFIX}%`],
    )) as ArchiveMovementRow[];

    if (movements.length === 0) {
      throw new BadRequestException('No archived reserve movements were found');
    }

    const now = new Date();
    for (const movement of movements) {
      const batchId = toInt(movement.batchId);
      const quantity = toInt(movement.quantity);
      if (batchId <= 0 || quantity <= 0) continue;

      await qr.query(
        `UPDATE stock_lot
         SET quantity = COALESCE(quantity, 0) + $1,
             "updatedAt" = NOW(),
             "updatedBy" = $2
         WHERE id = $3`,
        [quantity, userId, batchId],
      );
      await insertInventoryMovement(qr, {
        userId,
        bookVariantId: toInt(movement.bookVariantId),
        direction: 'IN',
        sourceType: 'sale',
        sourceId: id,
        sourceLineId: toInt(movement.sourceLineId) || undefined,
        batchId,
        quantity,
        unitCost: Number(movement.unitCost ?? 0),
        currency: 'UZS',
        exchangeRate: 1,
        amountInUzs: Number(movement.amountInUzs ?? 0),
        movedAt: now,
        notes: `${ARCHIVE_RELEASE_PREFIX} ${normalizedNote ?? 'Archive released to stock'}`,
      });
    }

    const lines = await lineRepo.find({
      where: { saleDocumentId: id, isActive: true },
      order: { id: 'ASC' },
    });
    for (const line of lines) {
      line.reservedQuantity = 0;
      line.updatedBy = userId;
    }
    await lineRepo.save(lines);

    doc.status = 'cancelled';
    if (normalizedNote) {
      doc.notes = [doc.notes?.trim(), normalizedNote].filter(Boolean).join('\n');
    }
    doc.updatedBy = userId;
    await docRepo.save(doc);
    await qr.commitTransaction();
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
  return findOne(id);
}
