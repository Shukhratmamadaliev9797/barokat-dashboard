import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { SaleDocumentLine } from '../../entities/sale-document-line.entity';
import { SaleDocument } from '../../entities/sale-document.entity';
import {
  insertInventoryMovement,
  normalizeInventoryBatchUnitCost,
  round2,
  toInt,
  type InventoryBatchFifoRow,
} from '../sale-document-posting-support.helper';
import { ARCHIVE_RESERVE_PREFIX } from './sale-document-archive.constants';

export async function archiveSaleDocument(params: {
  id: number;
  userId: string;
  note: string;
  dataSource: DataSource;
  findOne: (id: number) => Promise<SaleDocument>;
}): Promise<SaleDocument> {
  const { id, userId, note, dataSource, findOne } = params;
  const archiveNote = note.trim();
  if (!archiveNote) throw new BadRequestException('Archive note is required');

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
    if (doc.status !== 'draft') throw new BadRequestException('Only draft documents can be archived');

    const lines = await lineRepo
      .createQueryBuilder('line')
      .setLock('pessimistic_write')
      .where('line.saleDocumentId = :saleDocumentId', { saleDocumentId: id })
      .andWhere('line."isActive" = true')
      .orderBy('line.id', 'ASC')
      .getMany();
    if (lines.length === 0) throw new BadRequestException('Cannot archive an empty sale document');

    const now = new Date();
    for (const line of lines) {
      if ((line.reservedQuantity ?? 0) > 0) throw new BadRequestException(`Line ${line.id} is already reserved`);

      let remaining = Number(line.quantity);
      const fifoBatches = (await qr.query(
        `SELECT sl.id, sl.quantity, sl.cost_price AS "costPrice"
         FROM stock_lot sl
         WHERE sl.book_variant_id = $1
           AND sl."isActive" = true
           AND COALESCE(sl.quantity, 0) > 0
         ORDER BY sl.received_at ASC, sl.id ASC
         FOR UPDATE`,
        [line.bookVariantId],
      )) as InventoryBatchFifoRow[];

      for (const batch of fifoBatches) {
        if (remaining <= 0) break;
        const batchId = toInt(batch.id);
        const batchQty = toInt(batch.quantity);
        if (batchQty <= 0) continue;
        const takeQty = Math.min(batchQty, remaining);
        const unitCostUzs = normalizeInventoryBatchUnitCost(batch);
        const amountInUzs = round2(unitCostUzs * takeQty);

        await qr.query(
          `UPDATE stock_lot
           SET quantity = $1,
               "updatedAt" = NOW(),
               "updatedBy" = $2
           WHERE id = $3`,
          [batchQty - takeQty, userId, batchId],
        );
        await insertInventoryMovement(qr, {
          userId,
          bookVariantId: line.bookVariantId,
          direction: 'OUT',
          sourceType: 'sale',
          sourceId: id,
          sourceLineId: line.id,
          batchId,
          quantity: takeQty,
          unitCost: unitCostUzs,
          currency: 'UZS',
          exchangeRate: 1,
          amountInUzs,
          movedAt: now,
          notes: `${ARCHIVE_RESERVE_PREFIX} ${archiveNote}`,
        });
        remaining -= takeQty;
      }

      if (remaining > 0) {
        throw new BadRequestException(`Insufficient stock for variant ${line.bookVariantId}. Missing: ${remaining}`);
      }
      line.reservedQuantity = Number(line.quantity);
      line.updatedBy = userId;
    }

    await lineRepo.save(lines);
    doc.status = 'archived';
    doc.archivedAt = now;
    doc.archivedBy = userId;
    doc.archiveNote = archiveNote;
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
