import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CreateSaleReturnDto } from '../dto/create-sale-return.dto';
import { SaleReturnQueryDto } from '../dto/sale-return-query.dto';
import { SaleReturnDocument } from '../entities/sale-return-document.entity';
import { SaleReturnLine } from '../entities/sale-return-line.entity';
import { confirmSaleReturn } from '../helpers/sale-return-confirm.helper';
import {
  fixed2,
  fixed4,
  normalizeSaleReturnDateRange,
  round2,
} from '../helpers/sale-return-core-support.helper';

@Injectable()
export class SaleReturnService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(SaleReturnDocument)
    private readonly repo: Repository<SaleReturnDocument>,
    @InjectRepository(SaleReturnLine)
    private readonly lineRepo: Repository<SaleReturnLine>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
  ) {}

  async findAll(query: SaleReturnQueryDto, branchId: number): Promise<{
    count: number;
    results: SaleReturnDocument[];
    page: number;
    limit: number;
  }> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
    const qb = this.repo
      .createQueryBuilder('sr')
      .where('sr."isActive" = true')
      .andWhere('sr.branch_id = :branchId', { branchId });
    if (query.status) qb.andWhere('sr.status = :status', { status: query.status });
    if (query.mode) qb.andWhere('sr.mode = :mode', { mode: query.mode });

    const [fromDate, toDate] = normalizeSaleReturnDateRange(query.dateFrom, query.dateTo);
    if (fromDate) qb.andWhere('sr."createdAt" >= :fromDate', { fromDate: fromDate.toISOString() });
    if (toDate) qb.andWhere('sr."createdAt" <= :toDate', { toDate: toDate.toISOString() });

    qb.orderBy('sr."createdAt"', 'DESC')
      .addOrderBy('sr.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [results, count] = await qb.getManyAndCount();
    for (const doc of results) {
      doc.lines = await this.lineRepo.find({
        where: { saleReturnDocumentId: doc.id, isActive: true },
        order: { id: 'ASC' },
      });
    }
    return { count, results, page, limit };
  }

  async findOne(id: number, branchId: number): Promise<SaleReturnDocument> {
    const doc = await this.repo.findOne({
      where: { id, isActive: true, branchId },
      relations: ['lines'],
    });
    if (!doc) throw new NotFoundException('Qaytarish hujjati topilmadi');
    doc.lines = (doc.lines ?? []).filter((line) => line.isActive !== false).sort((a, b) => a.id - b.id);
    return doc;
  }

  async create(dto: CreateSaleReturnDto, branchId: number): Promise<SaleReturnDocument> {
    const mode = dto.mode ?? 'linked';
    const partyType = dto.partyType ?? 'none';
    const currency = dto.currency ?? 'UZS';
    const exchangeRate = currency === 'USD' ? Number(dto.exchangeRate ?? 0) : 1;
    if (currency === 'USD' && (!Number.isFinite(exchangeRate) || exchangeRate <= 0)) {
      throw new BadRequestException('USD qaytarish uchun exchangeRate > 0 bo‘lishi kerak');
    }
    if (mode === 'linked' && !dto.saleDocumentId) {
      throw new BadRequestException('linked mode uchun saleDocumentId kerak');
    }
    if (partyType !== 'none' && (!dto.partyId || dto.partyId <= 0)) {
      throw new BadRequestException('partyType tanlanganda partyId kerak');
    }

    const year = new Date().getFullYear();
    const countThisYear = await this.repo
      .createQueryBuilder('sr')
      .where('EXTRACT(YEAR FROM sr."createdAt") = :year', { year })
      .getCount();
    const documentNumber =
      dto.documentNumber?.trim() || `RET-${year}-${String(countThisYear + 1).padStart(4, '0')}`;
    const duplicate = await this.repo.findOne({ where: { documentNumber, isActive: true } });
    if (duplicate) {
      throw new BadRequestException(`Hujjat raqami ${documentNumber} allaqachon mavjud`);
    }

    const refundTotal = round2(
      dto.lines.reduce((sum, line) => sum + Number(line.refundPrice) * Number(line.quantity), 0),
    );

    const doc = await this.repo.save(
      this.repo.create({
        documentNumber,
        branchId,
        legacyBranchSaleDocumentId: dto.saleDocumentId,
        saleDocumentId: dto.saleDocumentId,
        mode,
        partyType,
        partyId: dto.partyId,
        currency,
        exchangeRate: fixed4(exchangeRate),
        refundTotal: fixed2(refundTotal),
        refundMethod: dto.refundMethod,
        status: 'draft',
        reason: dto.reason?.trim() || undefined,
      }),
    );

    await this.lineRepo.save(
      dto.lines.map((line) =>
        this.lineRepo.create({
          legacyBranchSaleReturnDocumentId: doc.id,
          saleReturnDocumentId: doc.id,
          legacyBranchSaleDocumentLineId: line.saleDocumentLineId,
          saleDocumentLineId: line.saleDocumentLineId,
          bookVariantId: line.bookVariantId,
          quantity: line.quantity,
          refundPrice: fixed2(Number(line.refundPrice)),
          refundTotal: fixed2(Number(line.refundPrice) * Number(line.quantity)),
          restockMode: line.restockMode ?? 'to_stock',
        }),
      ),
    );

    return this.findOne(doc.id, branchId);
  }

  async confirm(id: number, branchId: number, userId = 'system'): Promise<SaleReturnDocument> {
    return confirmSaleReturn({
      id,
      userId,
      dataSource: this.dataSource,
      findOne: (saleReturnId: number) => this.findOne(saleReturnId, branchId),
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
  }
}
