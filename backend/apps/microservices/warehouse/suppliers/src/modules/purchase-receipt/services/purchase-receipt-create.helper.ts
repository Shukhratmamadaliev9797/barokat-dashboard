import { BadRequestException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { CreatePurchaseReceiptDto } from '../dto/create-purchase-receipt.dto';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import { buildNextPurchaseReceiptNumber } from '../helpers/purchase-receipt-number.helper';
import {
  assertActiveBookVariants,
  resolveGlobalExchangeRate,
  validateSupplierAndPayment,
} from './purchase-receipt-mutations.shared';

export async function createPurchaseReceiptDoc(params: {
  repo: Repository<PurchaseReceipt>;
  lineRepo: Repository<PurchaseReceiptLine>;
  dto: CreatePurchaseReceiptDto;
}): Promise<number> {
  const { repo, lineRepo, dto } = params;
  const year = new Date().getFullYear();
  const countThisYear = await repo
    .createQueryBuilder('doc')
    .where('EXTRACT(YEAR FROM doc."createdAt") = :year', { year })
    .getCount();

  const documentNumber =
    dto.documentNumber ?? buildNextPurchaseReceiptNumber(year, countThisYear);
  const duplicate = await repo.findOne({
    where: { documentNumber, isActive: true },
  });
  if (duplicate) {
    throw new BadRequestException(
      `Hujjat raqami ${documentNumber} allaqachon mavjud`,
    );
  }

  validateSupplierAndPayment(
    dto.supplierId,
    dto.supplierPaymentAmount,
    dto.supplierPaymentMethod,
  );
  await assertActiveBookVariants(
    repo,
    (dto.lines ?? []).map((line) => line.bookVariantId),
  );

  const purchaseCurrency = dto.purchaseCurrency ?? 'UZS';
  const exchangeRate = await resolveGlobalExchangeRate(
    repo,
    purchaseCurrency,
    dto.exchangeRate,
  );

  const doc = repo.create({
    documentNumber,
    supplierId: dto.supplierId,
    warehouseId: dto.warehouseId,
    purchaseCurrency,
    exchangeRate,
    totalExtraCost: String(dto.totalExtraCost ?? 0),
    supplierPaymentAmount:
      dto.supplierPaymentAmount != null
        ? String(dto.supplierPaymentAmount)
        : undefined,
    supplierPaymentMethod: dto.supplierPaymentMethod,
    dueDate: dto.dueDate ?? undefined,
    notes: dto.notes,
    status: 'confirmed',
  });

  const saved = await repo.save(doc);
  if (dto.lines?.length) {
    const lines = dto.lines.map((line) =>
      lineRepo.create({
        purchaseReceiptId: saved.id,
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
    await lineRepo.save(lines);
  }

  return saved.id;
}
