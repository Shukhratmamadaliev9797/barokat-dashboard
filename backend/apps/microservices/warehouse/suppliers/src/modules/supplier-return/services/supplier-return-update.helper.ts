import { BadRequestException, NotFoundException } from '@nestjs/common';
import { SupplierReturn } from '../entities/supplier-return.entity';
import { SupplierReturnLine } from '../entities/supplier-return-line.entity';
import type { UpdateSupplierReturnDto } from '../dto/update-supplier-return.dto';
import type { SupplierReturnServiceDeps } from './supplier-return.service.types';
import { decreaseStockForSupplierReturn } from './supplier-return-stock-decrease.helper';
import { postSupplierReturnFinancialTransaction } from './supplier-return-financial.helper';
import { restoreStockForSupplierReturnDelete } from './supplier-return-stock-restore.helper';

export async function updateSupplierReturnDoc(params: {
  id: number;
  dto: UpdateSupplierReturnDto;
  userId: string;
  current: SupplierReturn;
  deps: SupplierReturnServiceDeps;
}): Promise<void> {
  const { id, dto, userId, current, deps } = params;
  if (current.status !== 'confirmed') {
    throw new BadRequestException(
      "Faqat 'confirmed' holatdagi tovar qaytarishni tahrirlash mumkin",
    );
  }

  const supplierId = Number(dto.supplierId ?? current.supplierId);
  if (!Number.isInteger(supplierId) || supplierId <= 0) {
    throw new BadRequestException('Ta`minotchi noto‘g‘ri');
  }

  const supplier = await deps.supplierRepo.findOne({
    where: { id: supplierId, isActive: true },
  });
  if (!supplier) throw new NotFoundException('Ta`minotchi topilmadi');

  const paymentType = dto.paymentType ?? current.paymentType;
  if (!['SOM', 'DOLLAR', 'KARTA'].includes(paymentType)) {
    throw new BadRequestException('paymentType noto‘g‘ri');
  }

  const exchangeRate =
    paymentType === 'DOLLAR'
      ? String(dto.exchangeRate ?? current.exchangeRate ?? '')
      : undefined;
  if (paymentType === 'DOLLAR') {
    const parsedRate = Number(exchangeRate ?? 0);
    if (!Number.isFinite(parsedRate) || parsedRate <= 0) {
      throw new BadRequestException("Dollar to'lovi uchun kurs kiriting");
    }
  }

  const warehouseName = dto.warehouseName?.trim() || current.warehouseName || 'Asosiy ombor';
  const returnDate = dto.returnDate ? new Date(dto.returnDate) : (current.returnDate ?? new Date());
  const notes = dto.notes === undefined ? current.notes : dto.notes?.trim() || undefined;

  const nextLinesInput =
    dto.lines ??
    (current.lines ?? []).map((line) => ({
      bookVariantId: line.bookVariantId,
      productName: line.productName,
      unit: line.unit,
      quantity: Number(line.quantity ?? 0),
      price: Number(line.price ?? 0),
    }));
  if (!nextLinesInput.length) {
    throw new BadRequestException("Tahrirlashda kamida bitta mahsulot qatori bo'lishi kerak");
  }

  const hasInvalidLine = nextLinesInput.some(
    (line) => !line.bookVariantId || Number(line.bookVariantId) <= 0,
  );
  if (hasInvalidLine) {
    throw new BadRequestException('Har bir qatorda mahsulot tanlanishi shart');
  }

  const totalAmount = nextLinesInput.reduce(
    (sum, line) => sum + Number((Number(line.quantity) * Number(line.price)).toFixed(2)),
    0,
  );
  if (totalAmount <= 0) {
    throw new BadRequestException('Umumiy summa 0 dan katta bo‘lishi kerak');
  }

  await deps.repo.manager.transaction(async (manager) => {
    await restoreStockForSupplierReturnDelete({ item: current, manager });
    await manager.query(
      `DELETE FROM financial_transaction WHERE reference_id = $1 AND reference_type = 'supplier_return'`,
      [id],
    );
    await manager.query(
      `DELETE FROM stock_movement WHERE source_type = 'supplier_return' AND source_id = $1`,
      [id],
    );
    await manager.query(`DELETE FROM supplier_return_line WHERE supplier_return_id = $1`, [id]);

    const docRepo = manager.getRepository(SupplierReturn);
    const lineRepo = manager.getRepository(SupplierReturnLine);
    const doc = await docRepo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Tovar qaytarish hujjati topilmadi');

    doc.supplierId = supplierId;
    doc.warehouseName = warehouseName;
    doc.paymentType = paymentType;
    doc.returnDate = returnDate;
    doc.exchangeRate = exchangeRate;
    doc.totalAmount = String(totalAmount.toFixed(2));
    doc.notes = notes;
    doc.status = 'confirmed';
    doc.confirmedAt = doc.confirmedAt ?? new Date();
    doc.confirmedBy = userId;
    doc.updatedBy = userId;
    await docRepo.save(doc);

    const lines = nextLinesInput.map((line) =>
      lineRepo.create({
        supplierReturnId: id,
        bookVariantId: line.bookVariantId,
        productName: line.productName.trim(),
        unit: line.unit?.trim() || undefined,
        quantity: String(Number(line.quantity).toFixed(3)),
        price: String(Number(line.price).toFixed(2)),
        lineTotal: String((Number(line.quantity) * Number(line.price)).toFixed(2)),
        createdBy: userId,
        updatedBy: userId,
      }),
    );
    const savedLines = await lineRepo.save(lines);
    doc.lines = savedLines;

    await decreaseStockForSupplierReturn({
      item: doc,
      lines: savedLines,
      query: manager.query.bind(manager),
    });

    await postSupplierReturnFinancialTransaction({
      item: doc,
      supplier,
      deps,
      qr: manager.queryRunner ?? undefined,
    });
  });
}
