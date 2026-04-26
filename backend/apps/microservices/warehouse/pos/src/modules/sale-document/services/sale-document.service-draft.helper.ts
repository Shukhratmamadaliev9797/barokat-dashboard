import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { CreateSaleDocumentDto } from '../dto/create-sale-document.dto';
import { UpdateSaleDocumentDto } from '../dto/update-sale-document.dto';
import { SaleDocumentLine } from '../entities/sale-document-line.entity';
import { SaleDocument } from '../entities/sale-document.entity';
import { SalePaymentLine } from '../entities/sale-payment-line.entity';
import { buildNextSaleDocumentNumber } from '../helpers/sale-document-number.helper';
import {
  fixed2,
  fixed4,
  prepareSaleDocumentDraftPayload,
  replaceSaleDocumentLinesAndPayments,
} from '../helpers/sale-document-draft.helper';
import {
  applyGlobalUsdExchangeRate,
  buildMergedCreateSaleDocumentDto,
} from '../helpers/sale-document-service.helper';

export async function createSaleDocumentDraft(params: {
  repo: Repository<SaleDocument>;
  lineRepo: Repository<SaleDocumentLine>;
  paymentRepo: Repository<SalePaymentLine>;
  dto: CreateSaleDocumentDto;
}): Promise<number> {
  const { repo, lineRepo, paymentRepo, dto } = params;
  const normalizedDto = await applyGlobalUsdExchangeRate({ manager: repo.manager, dto });
  const prepared = prepareSaleDocumentDraftPayload(normalizedDto);
  const year = new Date().getFullYear();
  const countThisYear = await repo.createQueryBuilder('sd').where('EXTRACT(YEAR FROM sd."createdAt") = :year', { year }).getCount();
  const documentNumber = dto.documentNumber?.trim() || buildNextSaleDocumentNumber(year, countThisYear);
  const duplicate = await repo.findOne({ where: { documentNumber, isActive: true } });
  if (duplicate) {
    throw new BadRequestException(`Hujjat raqami ${documentNumber} allaqachon mavjud`);
  }
  const saved = await repo.save(
    repo.create({
      documentNumber,
      status: 'draft',
      saleType: prepared.saleType,
      partyType: prepared.partyType,
      partyId: prepared.partyId,
      currency: prepared.currency,
      exchangeRate: fixed4(prepared.exchangeRate),
      warehouseId: prepared.warehouseId,
      sellerId: prepared.sellerId,
      receiptMode: prepared.receiptMode,
      paymentChannel: prepared.paymentChannel,
      walletCurrency: prepared.walletCurrency,
      notes: prepared.notes,
      dueDate: prepared.dueDate,
      subtotal: fixed2(prepared.totals.subtotal),
      discountTotal: fixed2(prepared.totals.discountTotal),
      grandTotal: fixed2(prepared.totals.grandTotal),
      paidTotal: fixed2(prepared.totals.paidTotal),
      debtTotal: fixed2(prepared.totals.debtTotal),
    }),
  );
  await replaceSaleDocumentLinesAndPayments({
    saleDocumentId: saved.id,
    lines: prepared.lines,
    payments: prepared.payments,
    lineRepo,
    paymentRepo,
  });
  return saved.id;
}

export async function updateSaleDocumentDraft(params: {
  repo: Repository<SaleDocument>;
  lineRepo: Repository<SaleDocumentLine>;
  paymentRepo: Repository<SalePaymentLine>;
  id: number;
  dto: UpdateSaleDocumentDto;
  current: SaleDocument;
}): Promise<number> {
  const { repo, lineRepo, paymentRepo, id, dto, current } = params;
  const doc = await repo.findOne({ where: { id, isActive: true } });
  if (!doc) throw new NotFoundException('Savdo hujjati topilmadi');
  if (doc.status !== 'draft') {
    throw new BadRequestException("Faqat 'draft' savdo hujjatini tahrirlash mumkin");
  }

  const merged = buildMergedCreateSaleDocumentDto({ current, dto });
  const normalizedMerged = await applyGlobalUsdExchangeRate({ manager: repo.manager, dto: merged });
  const prepared = prepareSaleDocumentDraftPayload(normalizedMerged);

  if (dto.documentNumber !== undefined) {
    const next = dto.documentNumber.trim();
    if (!next) throw new BadRequestException('documentNumber bo‘sh bo‘lishi mumkin emas');
    const duplicate = await repo.findOne({ where: { documentNumber: next, isActive: true } });
    if (duplicate && duplicate.id !== id) {
      throw new BadRequestException(`Hujjat raqami ${next} allaqachon mavjud`);
    }
    doc.documentNumber = next;
  }

  doc.saleType = prepared.saleType;
  doc.partyType = prepared.partyType;
  doc.partyId = prepared.partyId;
  doc.currency = prepared.currency;
  doc.exchangeRate = fixed4(prepared.exchangeRate);
  doc.warehouseId = prepared.warehouseId;
  doc.sellerId = prepared.sellerId;
  doc.receiptMode = prepared.receiptMode;
  doc.paymentChannel = prepared.paymentChannel;
  doc.walletCurrency = prepared.walletCurrency;
  doc.notes = prepared.notes;
  doc.dueDate = prepared.dueDate;
  doc.subtotal = fixed2(prepared.totals.subtotal);
  doc.discountTotal = fixed2(prepared.totals.discountTotal);
  doc.grandTotal = fixed2(prepared.totals.grandTotal);
  doc.paidTotal = fixed2(prepared.totals.paidTotal);
  doc.debtTotal = fixed2(prepared.totals.debtTotal);
  await repo.save(doc);

  if (dto.lines !== undefined || dto.payments !== undefined) {
    if (dto.lines !== undefined) {
      const rows = await lineRepo.find({ where: { saleDocumentId: id, isActive: true } });
      const hasReserved = rows.some((line) => (line.reservedQuantity ?? 0) > 0);
      if (hasReserved) {
        throw new BadRequestException('Reserved draft lines cannot be replaced. Release archive first.');
      }
    }
    await replaceSaleDocumentLinesAndPayments({
      saleDocumentId: id,
      lines: dto.lines ?? prepared.lines,
      payments: dto.payments ?? prepared.payments,
      lineRepo,
      paymentRepo,
    });
  }
  return id;
}
