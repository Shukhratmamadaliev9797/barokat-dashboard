import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { Supplier } from '../../supplier/entities/supplier.entity';
import { CreateSupplierDiscountDto } from '../dto/create-supplier-discount.dto';
import { SupplierDiscountQueryDto } from '../dto/supplier-discount-query.dto';
import { SupplierDiscountListResponseDto } from '../dto/supplier-discount-response.dto';
import { SupplierDiscount } from '../entities/supplier-discount.entity';
import { SupplierDiscountLine } from '../entities/supplier-discount-line.entity';
import { normalizeSupplierDiscountLines } from './supplier-discount-lines.helper';
import {
  getPurchaseReceiptForDiscount,
  postSupplierDiscountFinancialTransaction,
} from './supplier-discount-financial.helper';
import {
  findAllSupplierDiscounts,
  findOneSupplierDiscount,
} from './supplier-discount-query.helper';

@Injectable()
export class SupplierDiscountService {
  constructor(
    @InjectRepository(SupplierDiscount)
    private readonly repo: Repository<SupplierDiscount>,
    @InjectRepository(SupplierDiscountLine)
    private readonly lineRepo: Repository<SupplierDiscountLine>,
    @InjectRepository(Supplier)
    private readonly supplierRepo: Repository<Supplier>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
  ) {}

  async findAll(query: SupplierDiscountQueryDto): Promise<SupplierDiscountListResponseDto> {
    return findAllSupplierDiscounts({ repo: this.repo, query });
  }

  async findOne(id: number): Promise<SupplierDiscount & { supplierName?: string; purchaseReceiptNumber?: string }> {
    return findOneSupplierDiscount({ repo: this.repo, id });
  }

  async create(dto: CreateSupplierDiscountDto, confirmedBy = 'system'): Promise<SupplierDiscount> {
    const supplier = await this.supplierRepo.findOne({
      where: { id: dto.supplierId, isActive: true },
    });
    if (!supplier) throw new NotFoundException('Ta`minotchi topilmadi');

    const receipt = await getPurchaseReceiptForDiscount({
      repo: this.repo,
      id: dto.purchaseReceiptId,
    });
    if (Number(receipt.supplier_id) !== supplier.id) {
      throw new BadRequestException('Tanlangan kirim ushbu ta`minotchiga tegishli emas');
    }

    const { lines: normalizedLines, oldTotalAmount, newTotalAmount, discountAmount } =
      normalizeSupplierDiscountLines(dto.lines);

    let saved: SupplierDiscount | null = null;
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const documentNumber = await this.generateNextDocumentNumber();
      try {
        saved = await this.repo.save(
          this.repo.create({
            documentNumber,
            supplierId: supplier.id,
            purchaseReceiptId: dto.purchaseReceiptId,
            warehouseName: dto.warehouseName?.trim() || 'Asosiy ombor',
            discountDate: dto.discountDate ? new Date(dto.discountDate) : new Date(),
            purchaseCurrency: String(receipt.purchase_currency ?? 'UZS').toUpperCase(),
            exchangeRate: receipt.exchange_rate == null ? undefined : String(receipt.exchange_rate),
            discountPercent: String(Number(dto.discountPercent).toFixed(3)),
            oldTotalAmount: String(oldTotalAmount.toFixed(2)),
            newTotalAmount: String(newTotalAmount.toFixed(2)),
            discountAmount: String(discountAmount.toFixed(2)),
            status: 'confirmed',
            notes: dto.notes?.trim() || undefined,
            confirmedAt: new Date(),
            confirmedBy: String(confirmedBy || 'system'),
          }),
        );
        break;
      } catch (error) {
        if (this.isDuplicateSupplierDiscountDocNumberError(error)) {
          continue;
        }
        throw error;
      }
    }
    if (!saved) {
      throw new BadRequestException('Hujjat raqami band bo‘lib qoldi, qaytadan urinib ko‘ring');
    }

    await this.lineRepo.save(
      normalizedLines.map((line) =>
        this.lineRepo.create({
          supplierDiscountId: saved.id,
          bookVariantId: line.bookVariantId,
          productName: line.productName.trim(),
          unit: line.unit?.trim() || undefined,
          quantity: String(line.quantity.toFixed(3)),
          oldPrice: String(line.oldPrice.toFixed(2)),
          newPrice: String(line.newPrice.toFixed(2)),
          oldLineTotal: String(line.oldLineTotal.toFixed(2)),
          newLineTotal: String(line.newLineTotal.toFixed(2)),
        }),
      ),
    );

    await postSupplierDiscountFinancialTransaction({
      item: saved,
      supplier,
      supplierRepo: this.supplierRepo,
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
    return this.findOne(saved.id);
  }

  private async generateNextDocumentNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const prefix = `TCH-${year}-`;
    const rows = await this.repo.query<Array<{ next: string | number }>>(
      `
      SELECT COALESCE(MAX(NULLIF(SPLIT_PART(document_number, '-', 3), '')::int), 0) + 1 AS next
      FROM supplier_discount
      WHERE "isActive" = true
        AND document_number LIKE $1
      `,
      [`${prefix}%`],
    );
    const next = Number(rows?.[0]?.next ?? 1);
    const safeNext = Number.isFinite(next) && next > 0 ? next : 1;
    return `${prefix}${String(safeNext).padStart(4, '0')}`;
  }

  private isDuplicateSupplierDiscountDocNumberError(error: unknown): boolean {
    if (!(error instanceof QueryFailedError)) return false;
    const pgError = error.driverError as { code?: string; constraint?: string } | undefined;
    return (
      pgError?.code === '23505' &&
      pgError?.constraint === 'ux_supplier_discount_doc_no_active'
    );
  }

  // Edit flow requested by product:
  // 1) hard delete old discount and all linked records
  // 2) recreate as a new discount document with fresh calculations
  async update(
    id: number,
    dto: CreateSupplierDiscountDto,
    confirmedBy = 'system',
  ): Promise<SupplierDiscount> {
    await this.remove(id);
    return this.create(dto, confirmedBy);
  }

  async remove(id: number): Promise<void> {
    const existing = await this.repo.findOne({ where: { id, isActive: true } });
    if (!existing) throw new NotFoundException('Chegirma hujjati topilmadi');

    const affectedAccountIds = new Set<number>();

    await this.repo.manager.transaction(async (manager) => {
      const accountRows = await manager.query<Array<{ financialAccountId: number | string }>>(
        `
        SELECT DISTINCT financial_account_id AS "financialAccountId"
        FROM financial_transaction
        WHERE reference_type = 'supplier_discount'
          AND reference_id = $1
        `,
        [id],
      );
      for (const row of accountRows) {
        const accountId = Number(row.financialAccountId ?? 0);
        if (accountId > 0) affectedAccountIds.add(accountId);
      }

      await manager.query(
        `
        DELETE FROM financial_transaction
        WHERE reference_type = 'supplier_discount'
          AND reference_id = $1
        `,
        [id],
      );

      await manager.query(`DELETE FROM supplier_discount_line WHERE supplier_discount_id = $1`, [id]);
      await manager.query(`DELETE FROM supplier_discount WHERE id = $1`, [id]);
    });

    await Promise.all(
      Array.from(affectedAccountIds).map((accountId) =>
        this.financialAccountService.invalidateBalanceCache(accountId),
      ),
    );
  }

}
