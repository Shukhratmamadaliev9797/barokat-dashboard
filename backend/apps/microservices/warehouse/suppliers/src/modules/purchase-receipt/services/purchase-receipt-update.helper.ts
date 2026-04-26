import {
  BadRequestException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import type { DataSource, Repository } from 'typeorm';
import { UpdatePurchaseReceiptDto } from '../dto/update-purchase-receipt.dto';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import { syncEditedPurchaseReceiptStock } from './purchase-receipt-stock-sync.helper';
import {
  assertActiveBookVariants,
  resolveGlobalExchangeRate,
} from './purchase-receipt-mutations.shared';

export async function updatePurchaseReceiptDoc(params: {
  dataSource: DataSource;
  repo: Repository<PurchaseReceipt>;
  lineRepo: Repository<PurchaseReceiptLine>;
  id: number;
  dto: UpdatePurchaseReceiptDto;
  userId: string;
  loggerName: string;
}): Promise<void> {
  const { dataSource, repo, lineRepo, id, dto, userId, loggerName } = params;
  const doc = await repo.findOne({ where: { id, isActive: true } });
  if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
  if (doc.status !== 'confirmed') {
    throw new BadRequestException(
      "Faqat 'confirmed' holatdagi hujjatni tahrirlash mumkin",
    );
  }

  if (dto.documentNumber !== undefined) doc.documentNumber = dto.documentNumber;
  if (dto.supplierId !== undefined) doc.supplierId = dto.supplierId;
  if (dto.warehouseId !== undefined) doc.warehouseId = dto.warehouseId;
  if (dto.purchaseCurrency !== undefined) doc.purchaseCurrency = dto.purchaseCurrency;
  doc.exchangeRate = await resolveGlobalExchangeRate(
    repo,
    doc.purchaseCurrency,
    dto.exchangeRate,
  );
  if (dto.totalExtraCost !== undefined) doc.totalExtraCost = String(dto.totalExtraCost);
  if (dto.supplierPaymentAmount !== undefined) {
    doc.supplierPaymentAmount =
      dto.supplierPaymentAmount != null
        ? String(dto.supplierPaymentAmount)
        : undefined;
  }
  if (dto.supplierPaymentMethod !== undefined) {
    doc.supplierPaymentMethod = dto.supplierPaymentMethod;
  }
  if (dto.dueDate !== undefined) doc.dueDate = dto.dueDate ?? undefined;
  if (dto.notes !== undefined) doc.notes = dto.notes;
  doc.updatedBy = userId;
  await repo.save(doc);

  if (dto.lines !== undefined) {
    await assertActiveBookVariants(
      repo,
      (dto.lines ?? []).map((line) => line.bookVariantId),
    );

    await lineRepo
      .createQueryBuilder()
      .delete()
      .from(PurchaseReceiptLine)
      .where('purchase_receipt_id = :purchaseReceiptId', {
        purchaseReceiptId: id,
      })
      .execute();

    if (dto.lines.length > 0) {
      const newLines = dto.lines.map((line) =>
        lineRepo.create({
          purchaseReceiptId: id,
          bookVariantId: line.bookVariantId,
          lotNumber: line.lotNumber ?? line.batchNumber,
          quantity: line.quantity,
          purchaseCurrency: doc.purchaseCurrency,
          exchangeRate: doc.exchangeRate,
          supplierPrice: String(line.supplierPrice),
          extraCostPerUnit: String(line.extraCostPerUnit ?? 0),
          incomingPrice: String(line.incomingPrice),
          wholesalePercent: String(line.wholesalePercent ?? 0),
          wholesalePrice: String(line.wholesalePrice),
          salePrice: String(line.salePrice),
          retailPrice: String(line.retailPrice),
          printLabel: line.printLabel ?? true,
        }),
      );
      for (const line of newLines) {
        line.createdBy = userId;
        line.updatedBy = userId;
      }
      await lineRepo.save(newLines);
    }
  }

  await syncEditedPurchaseReceiptStock({
    dataSource,
    purchaseReceiptId: id,
    userId,
    logger: new Logger(loggerName),
  });
}
