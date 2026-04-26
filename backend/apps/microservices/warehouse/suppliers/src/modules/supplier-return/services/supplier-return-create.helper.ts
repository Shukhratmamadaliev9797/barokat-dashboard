import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { CreateSupplierReturnDto } from '../dto/create-supplier-return.dto';
import { SupplierReturn } from '../entities/supplier-return.entity';
import type { SupplierReturnLine } from '../entities/supplier-return-line.entity';
import { SupplierReturnLine as SupplierReturnLineEntity } from '../entities/supplier-return-line.entity';
import type { SupplierReturnServiceDeps } from './supplier-return.service.types';
import { decreaseStockForSupplierReturn } from './supplier-return-stock-decrease.helper';
import { postSupplierReturnFinancialTransaction } from './supplier-return-financial.helper';

export async function createSupplierReturnDoc(params: {
  dto: CreateSupplierReturnDto;
  actor: string;
  deps: SupplierReturnServiceDeps;
}): Promise<number> {
  const { dto, actor, deps } = params;
  if (!['SOM', 'DOLLAR', 'KARTA'].includes(dto.paymentType)) {
    throw new BadRequestException('paymentType noto‘g‘ri');
  }

  const supplier = await deps.supplierRepo.findOne({
    where: { id: dto.supplierId, isActive: true },
  });
  if (!supplier) throw new NotFoundException('Ta`minotchi topilmadi');

  const year = new Date().getFullYear();
  const count = await deps.repo
    .createQueryBuilder('d')
    .where('EXTRACT(YEAR FROM d."createdAt") = :year', { year })
    .getCount();
  const documentNumber = `TRQ-${year}-${String(count + 1).padStart(4, '0')}`;

  const totalAmount = dto.lines.reduce(
    (sum, line) =>
      sum + Number((Number(line.quantity) * Number(line.price)).toFixed(2)),
    0,
  );
  if (totalAmount <= 0) {
    throw new BadRequestException('Umumiy summa 0 dan katta bo‘lishi kerak');
  }

  const hasInvalidLine = dto.lines.some(
    (line) => !line.bookVariantId || Number(line.bookVariantId) <= 0,
  );
  if (hasInvalidLine) {
    throw new BadRequestException('Har bir qatorda mahsulot tanlanishi shart');
  }

  let savedId = 0;
  await deps.repo.manager.transaction(async (manager) => {
    const docRepo = manager.getRepository(SupplierReturn);
    const lineRepo = manager.getRepository(SupplierReturnLineEntity);

    const saved = await docRepo.save(
      docRepo.create({
        documentNumber,
        supplierId: dto.supplierId,
        warehouseName: dto.warehouseName?.trim() || 'Asosiy ombor',
        paymentType: dto.paymentType,
        returnDate: dto.returnDate ? new Date(dto.returnDate) : new Date(),
        exchangeRate: dto.exchangeRate ? String(dto.exchangeRate) : undefined,
        status: 'confirmed',
        totalAmount: String(totalAmount.toFixed(2)),
        notes: dto.notes?.trim() || undefined,
        confirmedAt: new Date(),
        confirmedBy: actor,
        createdBy: actor,
        updatedBy: actor,
      }),
    );

    const lines = dto.lines.map((line) =>
      lineRepo.create({
        supplierReturnId: saved.id,
        bookVariantId: line.bookVariantId,
        productName: line.productName.trim(),
        unit: line.unit?.trim() || undefined,
        quantity: String(Number(line.quantity).toFixed(3)),
        price: String(Number(line.price).toFixed(2)),
        lineTotal: String((Number(line.quantity) * Number(line.price)).toFixed(2)),
        createdBy: actor,
        updatedBy: actor,
      }),
    );

    const savedLines = await lineRepo.save(lines);
    saved.lines = savedLines as unknown as SupplierReturnLine[];

    await decreaseStockForSupplierReturn({
      item: saved,
      lines: savedLines,
      query: manager.query.bind(manager),
    });

    await postSupplierReturnFinancialTransaction({
      item: saved,
      supplier,
      deps,
      qr: manager.queryRunner ?? undefined,
    });

    savedId = saved.id;
  });

  return savedId;
}
