import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSaleDocumentDto, type CreateSaleDocumentLineDto } from '../dto/create-sale-document.dto';
import { UpdateSaleDocumentDto } from '../dto/update-sale-document.dto';
import { SaleDocumentLine } from '../entities/sale-document-line.entity';
import { SaleDocument } from '../entities/sale-document.entity';
import { SalePaymentLine } from '../entities/sale-payment-line.entity';
import { buildNextSaleDocumentNumber } from '../helpers/sale-document-number.helper';
import {
  applyGlobalUsdExchangeRate,
  buildMergedCreateSaleDocumentDto,
} from '../helpers/sale-document-service.helper';
import {
  fixed2,
  fixed4,
  prepareSaleDocumentDraftPayload,
  replaceSaleDocumentLinesAndPayments,
} from '../helpers/sale-document-draft.helper';
import { SaleDocumentQueryService } from './sale-document-query.service';

@Injectable()
export class SaleDocumentDraftService {
  constructor(
    @InjectRepository(SaleDocument)
    private readonly repo: Repository<SaleDocument>,
    @InjectRepository(SaleDocumentLine)
    private readonly lineRepo: Repository<SaleDocumentLine>,
    @InjectRepository(SalePaymentLine)
    private readonly paymentRepo: Repository<SalePaymentLine>,
    private readonly queryService: SaleDocumentQueryService,
  ) {}

  async create(dto: CreateSaleDocumentDto): Promise<SaleDocument> {
    const normalizedDto = await applyGlobalUsdExchangeRate({ manager: this.repo.manager, dto });
    const prepared = prepareSaleDocumentDraftPayload(normalizedDto);
    const year = new Date().getFullYear();
    const countThisYear = await this.repo
      .createQueryBuilder('sd')
      .where('EXTRACT(YEAR FROM sd."createdAt") = :year', { year })
      .getCount();
    const documentNumber = dto.documentNumber?.trim() || buildNextSaleDocumentNumber(year, countThisYear);
    const duplicate = await this.repo.findOne({ where: { documentNumber, isActive: true } });
    if (duplicate) {
      throw new BadRequestException(`Hujjat raqami ${documentNumber} allaqachon mavjud`);
    }

    const saved = await this.repo.save(
      this.repo.create({
        documentNumber,
        status: 'draft',
        saleType: prepared.saleType,
        partyType: prepared.partyType,
        partyId: prepared.partyId,
        currency: prepared.currency,
        exchangeRate: fixed4(prepared.exchangeRate),
        warehouseId: prepared.warehouseId,
        branchId: prepared.warehouseId,
        sellerId: prepared.sellerId,
        receiptMode: prepared.receiptMode,
        paymentChannel: prepared.paymentChannel,
        walletCurrency: prepared.walletCurrency,
        notes: prepared.notes,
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
      lineRepo: this.lineRepo,
      paymentRepo: this.paymentRepo,
    });
    return this.queryService.findOne(saved.id);
  }

  async update(id: number, dto: UpdateSaleDocumentDto): Promise<SaleDocument> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Savdo hujjati topilmadi');
    if (doc.status !== 'draft') {
      throw new BadRequestException("Faqat 'draft' savdo hujjatini tahrirlash mumkin");
    }

    const current = await this.queryService.findOne(id);
    const merged = buildMergedCreateSaleDocumentDto({ current, dto });
    const normalizedMerged = await applyGlobalUsdExchangeRate({ manager: this.repo.manager, dto: merged });
    const prepared = prepareSaleDocumentDraftPayload(normalizedMerged);

    if (dto.documentNumber !== undefined) {
      const next = dto.documentNumber.trim();
      if (!next) throw new BadRequestException('documentNumber bo‘sh bo‘lishi mumkin emas');
      const duplicate = await this.repo.findOne({ where: { documentNumber: next, isActive: true } });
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
    doc.branchId = prepared.warehouseId;
    doc.sellerId = prepared.sellerId;
    doc.receiptMode = prepared.receiptMode;
    doc.paymentChannel = prepared.paymentChannel;
    doc.walletCurrency = prepared.walletCurrency;
    doc.notes = prepared.notes;
    doc.subtotal = fixed2(prepared.totals.subtotal);
    doc.discountTotal = fixed2(prepared.totals.discountTotal);
    doc.grandTotal = fixed2(prepared.totals.grandTotal);
    doc.paidTotal = fixed2(prepared.totals.paidTotal);
    doc.debtTotal = fixed2(prepared.totals.debtTotal);
    await this.repo.save(doc);

    if (dto.lines !== undefined || dto.payments !== undefined) {
      if (dto.lines !== undefined) {
        const rows = await this.lineRepo.find({ where: { saleDocumentId: id, isActive: true } });
        if (rows.some((line) => (line.reservedQuantity ?? 0) > 0)) {
          throw new BadRequestException('Reserved draft lines cannot be replaced. Release archive first.');
        }
      }
      await replaceSaleDocumentLinesAndPayments({
        saleDocumentId: id,
        lines: dto.lines ?? prepared.lines,
        payments: dto.payments ?? prepared.payments,
        lineRepo: this.lineRepo,
        paymentRepo: this.paymentRepo,
      });
    }
    return this.queryService.findOne(id);
  }

  async replaceLines(id: number, lines: CreateSaleDocumentLineDto[]): Promise<SaleDocument> {
    return this.update(id, { lines });
  }
}
