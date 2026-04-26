import { BadRequestException, Logger, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import { getPurchaseReceiptDeleteCheck } from './purchase-receipt-checks.helper';

export async function removePurchaseReceiptHard(params: {
  dataSource: DataSource;
  id: number;
  userId: string;
  logger: Logger;
}): Promise<void> {
  const { dataSource, id, userId, logger } = params;
  const repo = dataSource.getRepository(PurchaseReceipt);
  const check = await getPurchaseReceiptDeleteCheck({ repo, id });
  if (!check.deletable) {
    throw new BadRequestException(
      check.reasons[0] || "Kirimni o'chirib bo'lmaydi: bog'langan hujjatlar mavjud",
    );
  }

  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    const doc = await qr.manager.getRepository(PurchaseReceipt).findOne({
      where: { id, isActive: true },
    });
    if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');

    const lotRows = (await qr.query(
      'SELECT id FROM stock_lot WHERE purchase_receipt_id = $1',
      [id],
    )) as Array<{ id: number | string }>;
    const lotIds = lotRows
      .map((row) => Number(row.id))
      .filter((value) => Number.isInteger(value) && value > 0);

    if (lotIds.length > 0) {
      await qr.query('DELETE FROM stock_movement WHERE stock_lot_id = ANY($1::int[])', [lotIds]);
      await qr.query('DELETE FROM stock_lot_ownership WHERE stock_lot_id = ANY($1::int[])', [lotIds]);
    }

    await qr.query(
      `DELETE FROM stock_movement
       WHERE source_type = 'purchase_receipt'
         AND source_id = $1`,
      [id],
    );
    await qr.query(
      `DELETE FROM financial_transaction
       WHERE reference_id = $1
         AND reference_type IN ('purchase_receipt', 'kirim_document')`,
      [id],
    );
    await qr.query('DELETE FROM stock_lot WHERE purchase_receipt_id = $1', [id]);
    await qr.query('DELETE FROM purchase_receipt_line WHERE purchase_receipt_id = $1', [id]);
    await qr.query(
      `DELETE FROM purchase_receipt
       WHERE id = $1
         AND "isActive" = true`,
      [id],
    );

    await qr.commitTransaction();
    logger.log(`purchase_receipt hard-deleted: id=${id}, userId=${userId}`);
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}
