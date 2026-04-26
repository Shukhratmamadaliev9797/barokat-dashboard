import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { getCurrentExchangeRate } from '@common/utils';
import { Repository } from 'typeorm';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { CreatePurchaseReceiptDto } from '../dto/create-purchase-receipt.dto';
import { UpdatePurchaseReceiptDto } from '../dto/update-purchase-receipt.dto';
import { PurchaseReceiptQueryDto } from '../dto/purchase-receipt-query.dto';
import { PurchaseReceiptListResponseDto } from '../dto/purchase-receipt-list-response.dto';
import { buildNextPurchaseReceiptNumber } from '../helpers/purchase-receipt-number.helper';
@Injectable()
export class PurchaseReceiptService {
  constructor(
    @InjectRepository(PurchaseReceipt)
    private readonly repo: Repository<PurchaseReceipt>,
    @InjectRepository(PurchaseReceiptLine)
    private readonly lineRepo: Repository<PurchaseReceiptLine>,
  ) {}
  async findAll(
    query: PurchaseReceiptQueryDto,
  ): Promise<PurchaseReceiptListResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const offset = (page - 1) * limit;
    const conditions: string[] = ['kd."isActive" = true'];
    const params: (string | number | Date)[] = [];
    if (query.status) {
      params.push(query.status);
      conditions.push(`kd.status = $${params.length}`);
    }
    if (query.supplierId) {
      params.push(query.supplierId);
      conditions.push(`kd.supplier_id = $${params.length}`);
    }
    if (query.dateFrom) {
      params.push(new Date(query.dateFrom));
      conditions.push(`kd.received_at >= $${params.length}`);
    }
    if (query.dateTo) {
      params.push(new Date(query.dateTo));
      conditions.push(`kd.received_at <= $${params.length}`);
    }
    const where = conditions.join(' AND ');
    type CountRow = { total: string };
    const [{ total }] = await this.repo.manager.query<CountRow[]>(
      `SELECT COUNT(*) AS total FROM purchase_receipt kd WHERE ${where}`,
      params,
    );
    params.push(limit);
    const limitIdx = params.length;
    params.push(offset);
    const offsetIdx = params.length;
    type ListRow = {
      id: string;
      documentNumber: string;
      status: string;
      supplierId: string | null;
      warehouseId: string | null;
      supplierName: string | null;
      receivedAt: Date;
      purchaseCurrency: string;
      createdAt: Date;
      lineCount: string;
      totalAmount: string;
    };
    const rows = await this.repo.manager.query<ListRow[]>(
      `SELECT          kd.id,          kd.document_number       AS "documentNumber",          kd.status,          kd.supplier_id           AS "supplierId",          kd.warehouse_id          AS "warehouseId",          s.name                   AS "supplierName",          kd.received_at           AS "receivedAt",          kd.purchase_currency     AS "purchaseCurrency",          kd."createdAt",          COALESCE(agg.line_count, 0)     AS "lineCount",          COALESCE(agg.total_amount, '0') AS "totalAmount"        FROM purchase_receipt kd        LEFT JOIN supplier s ON s.id = kd.supplier_id AND s."isActive" = true        LEFT JOIN LATERAL (          SELECT            COUNT(*)::integer                                        AS line_count,            SUM(l.quantity * l.incoming_price)::numeric(14,2)::text AS total_amount          FROM purchase_receipt_line l          WHERE l.purchase_receipt_id = kd.id AND l."isActive" = true        ) agg ON true        WHERE ${where}        ORDER BY kd."createdAt" DESC        LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
      params,
    );
    return {
      data: rows.map((row) => ({
        id: Number(row.id),
        documentNumber: row.documentNumber,
        status: row.status,
        supplierId: row.supplierId != null ? Number(row.supplierId) : undefined,
        warehouseId: Number(row.warehouseId ?? 1),
        supplierName: row.supplierName ?? undefined,
        receivedAt: new Date(row.receivedAt),
        purchaseCurrency: row.purchaseCurrency,
        lineCount: Number(row.lineCount),
        totalAmount: row.totalAmount,
        createdAt: new Date(row.createdAt),
      })),
      total: Number(total),
      page,
      limit,
    };
  }
  async findOne(id: number): Promise<PurchaseReceipt> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
    doc.lines = await this.lineRepo.find({
      where: { purchaseReceiptId: id, isActive: true },
      order: { id: 'ASC' },
    });
    return doc;
  }
  async create(dto: CreatePurchaseReceiptDto): Promise<PurchaseReceipt> {
    const year = new Date().getFullYear();
    const countThisYear = await this.repo
      .createQueryBuilder('doc')
      .where('EXTRACT(YEAR FROM doc."createdAt") = :year', { year })
      .getCount();
    const documentNumber =
      dto.documentNumber ?? buildNextPurchaseReceiptNumber(year, countThisYear);
    const duplicate = await this.repo.findOne({
      where: { documentNumber, isActive: true },
    });
    if (duplicate) {
      throw new BadRequestException(
        `Hujjat raqami ${documentNumber} allaqachon mavjud`,
      );
    }
    if (!Number.isInteger(dto.supplierId) || Number(dto.supplierId) <= 0) {
      throw new BadRequestException("Ta'minotchi tanlanishi shart");
    }
    if (
      Number(dto.supplierPaymentAmount ?? 0) > 0 &&
      !String(dto.supplierPaymentMethod ?? '').trim()
    ) {
      throw new BadRequestException("To'lov usuli tanlanishi shart");
    }
    await this.assertActiveBookVariants(
      (dto.lines ?? []).map((line) => line.bookVariantId),
    );
    const purchaseCurrency = dto.purchaseCurrency ?? 'UZS';
    const exchangeRate = await this.resolveGlobalExchangeRate(
      purchaseCurrency,
      dto.exchangeRate,
    );
    const doc = this.repo.create({
      documentNumber,
      supplierId: dto.supplierId,
      warehouseId: dto.warehouseId,
      receivedAt: new Date(dto.receivedAt),
      purchaseCurrency,
      exchangeRate,
      totalExtraCost: String(dto.totalExtraCost ?? 0),
      supplierPaymentAmount:
        dto.supplierPaymentAmount != null
          ? String(dto.supplierPaymentAmount)
          : undefined,
      supplierPaymentMethod: dto.supplierPaymentMethod,
      notes: dto.notes,
      status: 'confirmed',
    });
    const saved = await this.repo.save(doc);
    if (dto.lines?.length) {
      const lines = dto.lines.map((line) =>
        this.lineRepo.create({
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
      await this.lineRepo.save(lines);
    }
    return this.findOne(saved.id);
  }
  async update(
    id: number,
    dto: UpdatePurchaseReceiptDto,
  ): Promise<PurchaseReceipt> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
    if (doc.status !== 'confirmed') {
      throw new BadRequestException(
        "Faqat 'confirmed' holatdagi hujjatni tahrirlash mumkin",
      );
    }
    if (dto.documentNumber !== undefined)
      doc.documentNumber = dto.documentNumber;
    if (dto.supplierId !== undefined) doc.supplierId = dto.supplierId;
    if (dto.warehouseId !== undefined) doc.warehouseId = dto.warehouseId;
    if (dto.receivedAt !== undefined) doc.receivedAt = new Date(dto.receivedAt);
    if (dto.purchaseCurrency !== undefined)
      doc.purchaseCurrency = dto.purchaseCurrency;
    doc.exchangeRate = await this.resolveGlobalExchangeRate(
      doc.purchaseCurrency,
      dto.exchangeRate,
    );
    if (dto.totalExtraCost !== undefined)
      doc.totalExtraCost = String(dto.totalExtraCost);
    if (dto.supplierPaymentAmount !== undefined) {
      doc.supplierPaymentAmount =
        dto.supplierPaymentAmount != null
          ? String(dto.supplierPaymentAmount)
          : undefined;
    }
    if (dto.supplierPaymentMethod !== undefined) {
      doc.supplierPaymentMethod = dto.supplierPaymentMethod;
    }
    if (dto.notes !== undefined) doc.notes = dto.notes;
    await this.repo.save(doc);
    if (dto.lines !== undefined) {
      await this.assertActiveBookVariants(
        (dto.lines ?? []).map((line) => line.bookVariantId),
      );
      const existing = await this.lineRepo.find({
        where: { purchaseReceiptId: id, isActive: true },
      });
      for (const line of existing) {
        line.isActive = false;
        line.deletedAt = new Date();
      }
      await this.lineRepo.save(existing);
      if (dto.lines.length > 0) {
        const newLines = dto.lines.map((line) =>
          this.lineRepo.create({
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
        await this.lineRepo.save(newLines);
      }
    }
    return this.findOne(id);
  }
  async remove(id: number): Promise<void> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
    if (doc.status !== 'confirmed') {
      throw new BadRequestException(
        "Faqat 'cancelled' holatdagi hujjatni o'chirish mumkin",
      );
    }
    doc.isActive = false;
    doc.deletedAt = new Date();
    await this.repo.save(doc);
  }
  private async assertActiveBookVariants(ids: number[]): Promise<void> {
    const uniqueIds = [
      ...new Set(
        ids.map((value) => Number(value)).filter((value) => value > 0),
      ),
    ];
    if (!uniqueIds.length) return;
    const placeholders = uniqueIds
      .map((_, index) => `$${index + 1}`)
      .join(', ');
    const rows: Array<{ id: number | string }> = await this.repo.manager.query(
      `SELECT id        FROM book_variant        WHERE "isActive" = true          AND id IN (${placeholders})`,
      uniqueIds,
    );
    const found = new Set(rows.map((row) => Number(row.id)));
    const missing = uniqueIds.filter((value) => !found.has(value));
    if (missing.length) {
      throw new BadRequestException(
        `Quyidagi bookVariantId lar topilmadi yoki faol emas: ${missing.join(', ')}`,
      );
    }
  }
  private async resolveGlobalExchangeRate(
    purchaseCurrency: string,
    requestRate?: number,
  ): Promise<string | undefined> {
    if (purchaseCurrency !== 'USD') {
      if (requestRate == null) return undefined;
      return String(requestRate);
    }
    const currentRate = (
      await getCurrentExchangeRate(this.repo.manager, 'USD', 'UZS')
    ).rate;
    return String(currentRate);
  }
}
