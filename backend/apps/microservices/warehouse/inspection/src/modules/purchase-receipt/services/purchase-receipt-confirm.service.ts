import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, QueryRunner, Repository } from 'typeorm';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import {
  calculatePurchaseReceiptExtraCostTotal,
  calculatePurchaseReceiptSupplierSubtotal,
  calculatePurchaseReceiptTotal,
  createPurchaseReceiptLedgerEntryIfAvailable,
  resolveWarehouseExpenseAccountIdIfAvailable,
  reversePurchaseReceiptLedgerEntriesIfAvailable,
  resolvePurchaseReceiptRate,
} from '../helpers/purchase-receipt-ledger.helper';
function buildReceiptLotNumber(
  receivedAt: Date,
  bookVariantId: number,
): string {
  const year = receivedAt.getFullYear();
  const month = String(receivedAt.getMonth() + 1).padStart(2, '0');
  const day = String(receivedAt.getDate()).padStart(2, '0');
  const hour = String(receivedAt.getHours()).padStart(2, '0');
  const minute = String(receivedAt.getMinutes()).padStart(2, '0');
  const second = String(receivedAt.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}-${hour}${minute}${second}-${bookVariantId}`;
}
@Injectable()
export class PurchaseReceiptConfirmService {
  private readonly logger = new Logger(PurchaseReceiptConfirmService.name);
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(PurchaseReceipt)
    private readonly repo: Repository<PurchaseReceipt>,
    @InjectRepository(PurchaseReceiptLine)
    private readonly lineRepo: Repository<PurchaseReceiptLine>,
  ) {}
  async confirm(id: number, userId: string): Promise<PurchaseReceipt> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
    if (doc.status !== 'confirmed') {
      throw new BadRequestException(
        "Faqat 'confirmed' holatdagi hujjatni tasdiqlash mumkin",
      );
    }
    const lines = await this.lineRepo.find({
      where: { purchaseReceiptId: id, isActive: true },
      order: { id: 'ASC' },
    });
    if (lines.length === 0) {
      throw new BadRequestException(
        "Hujjatda kamida bitta satr bo'lishi kerak",
      );
    }
    await this.assertActiveBookVariants(
      lines.map((line) => line.bookVariantId),
    );
    const rate = resolvePurchaseReceiptRate(
      doc.purchaseCurrency,
      doc.exchangeRate,
    );
    const now = new Date();
    const totalAmount = calculatePurchaseReceiptTotal(lines);
    const supplierSubtotal = calculatePurchaseReceiptSupplierSubtotal(lines);
    const extraCostAmount = calculatePurchaseReceiptExtraCostTotal(
      lines,
      doc.totalExtraCost,
    );
    const supplierAmount = Number(
      Math.max(
        0,
        Math.min(totalAmount, supplierSubtotal || totalAmount),
      ).toFixed(2),
    );
    const supplierPaymentAmount = Number(
      Math.max(
        0,
        Math.min(supplierAmount, Number(doc.supplierPaymentAmount ?? 0)),
      ).toFixed(2),
    );
    const supplierDebtAmount = Number(
      Math.max(0, supplierAmount - supplierPaymentAmount).toFixed(2),
    );
    const warehouseExtraAmount = Number(
      Math.max(
        0,
        Math.min(totalAmount - supplierAmount, extraCostAmount),
      ).toFixed(2),
    );
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      for (const line of lines) {
        const incomingUzs = (Number(line.incomingPrice) * rate).toFixed(2);
        const supplierUzs = (Number(line.supplierPrice) * rate).toFixed(2);
        const wholesaleUzs = (Number(line.wholesalePrice) * rate).toFixed(2);
        const saleUzs = (Number(line.salePrice) * rate).toFixed(2);
        const retailUzs = (Number(line.retailPrice) * rate).toFixed(2);
        const baseLotDate = doc.receivedAt ?? now;
        const batchNum =
          line.lotNumber?.trim() ||
          buildReceiptLotNumber(baseLotDate, line.bookVariantId);
        const insertedLots = (await qr.query(
          `INSERT INTO stock_lot              (book_variant_id, quantity, cost_price, supplier_price, wholesale_price,               sale_price, retail_price, received_at, supplier_id,               purchase_receipt_id, lot_number,               "isActive", "createdAt", "updatedAt", "createdBy")            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true, NOW(), NOW(), $12)            RETURNING id`,
          [
            line.bookVariantId,
            line.quantity,
            incomingUzs,
            supplierUzs,
            wholesaleUzs,
            saleUzs,
            retailUzs,
            doc.receivedAt,
            doc.supplierId ?? null,
            id,
            batchNum,
            userId,
          ],
        )) as Array<{ id: number | string }>;
        const stockLotId = Number(insertedLots[0]?.id ?? 0);
        if (!Number.isInteger(stockLotId) || stockLotId <= 0) {
          throw new BadRequestException(
            'Kirim uchun stock_lot yaratib bo‘lmadi',
          );
        }
        await qr.query(
          `INSERT INTO stock_lot_ownership              (stock_lot_id, owner_type, owner_id, "isActive", "createdAt", "updatedAt", "createdBy")            VALUES ($1, 'warehouse', $2, true, NOW(), NOW(), $3)`,
          [stockLotId, Number(doc.warehouseId ?? 1), userId],
        );
        await qr.query(
          `UPDATE purchase_receipt_line            SET lot_number = $1, "updatedAt" = NOW(), "updatedBy" = $3            WHERE id = $2`,
          [batchNum, line.id, userId],
        );
        await this.insertStockMovement(qr, {
          userId,
          warehouseId: Number(doc.warehouseId ?? 1),
          bookVariantId: Number(line.bookVariantId),
          direction: 'IN',
          sourceType: 'purchase_receipt',
          sourceId: id,
          sourceLineId: Number(line.id),
          stockLotId,
          lotNumber: batchNum,
          quantity: Number(line.quantity),
          unitCost: Number(incomingUzs),
          currency: 'UZS',
          exchangeRate: 1,
          movedAt: doc.receivedAt ?? now,
          notes: `Tovar kirimi #${doc.documentNumber}`,
          counterpartyType: doc.supplierId ? 'supplier' : undefined,
          counterpartyId: doc.supplierId ?? undefined,
        });
      }
      await createPurchaseReceiptLedgerEntryIfAvailable({
        qr,
        logger: this.logger,
        userId,
        receiptId: id,
        supplierId: doc.supplierId,
        purchaseCurrency: doc.purchaseCurrency,
        exchangeRate: doc.exchangeRate,
        transactionDate: doc.receivedAt,
        documentNumber: doc.documentNumber,
        amount: supplierDebtAmount,
        type: 'KIRIM',
        direction: 'DEBIT',
        notes: `Tovar kirimi #${doc.documentNumber} tasdiqlandi`,
      });
      await createPurchaseReceiptLedgerEntryIfAvailable({
        qr,
        logger: this.logger,
        userId,
        receiptId: id,
        supplierId: doc.supplierId,
        purchaseCurrency: doc.purchaseCurrency,
        exchangeRate: doc.exchangeRate,
        transactionDate: doc.receivedAt,
        documentNumber: doc.documentNumber,
        amount: supplierPaymentAmount,
        type: 'SUPPLIER_PAYMENT',
        direction: 'CREDIT',
        paymentMethod: doc.supplierPaymentMethod as any,
        notes: `Taminotchiga to'lov #${doc.documentNumber} (kirim bo'yicha oldindan to'lov)`,
      });
      if (warehouseExtraAmount > 0) {
        const warehouseExpenseAccountId =
          await resolveWarehouseExpenseAccountIdIfAvailable({
            qr,
            logger: this.logger,
            userId,
          });
        if (warehouseExpenseAccountId) {
          await createPurchaseReceiptLedgerEntryIfAvailable({
            qr,
            logger: this.logger,
            userId,
            receiptId: id,
            financialAccountId: warehouseExpenseAccountId,
            purchaseCurrency: doc.purchaseCurrency,
            exchangeRate: doc.exchangeRate,
            transactionDate: doc.receivedAt,
            documentNumber: doc.documentNumber,
            amount: warehouseExtraAmount,
            type: 'KIRIM',
            direction: 'DEBIT',
            notes: `Kirim #${doc.documentNumber} qo'shimcha xarajati`,
          });
        }
      }
      await qr.query(
        `UPDATE purchase_receipt          SET status = 'confirmed',              confirmed_by = $1,              "updatedAt" = NOW(),              "updatedBy" = $1          WHERE id = $2`,
        [userId, id],
      );
      await qr.commitTransaction();
    } catch (error) {
      await qr.rollbackTransaction();
      throw error;
    } finally {
      await qr.release();
    }
    return this.findOneWithActiveLines(id);
  }
  async cancel(id: number, userId: string): Promise<PurchaseReceipt> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
    if (doc.status === 'cancelled') {
      throw new BadRequestException('Hujjat allaqachon bekor qilingan');
    }
    if (doc.status !== 'confirmed') {
      throw new BadRequestException(
        'Faqat tasdiqlangan hujjatni bekor qilish mumkin',
      );
    }
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const now = new Date();
      const lots = (await qr.query(
        `SELECT id, book_variant_id AS "bookVariantId", quantity, cost_price AS "costPrice", lot_number AS "lotNumber"          FROM stock_lot          WHERE purchase_receipt_id = $1            AND "isActive" = true`,
        [id],
      )) as Array<{
        id: number | string;
        bookVariantId: number | string;
        quantity: number | string;
        costPrice: number | string;
        lotNumber: string | null;
      }>;
      for (const lot of lots) {
        const qty = Number(lot.quantity ?? 0);
        if (!Number.isFinite(qty) || qty <= 0) continue;
        await this.insertStockMovement(qr, {
          userId,
          warehouseId: Number(doc.warehouseId ?? 1),
          bookVariantId: Number(lot.bookVariantId),
          direction: 'OUT',
          sourceType: 'purchase_receipt',
          sourceId: id,
          stockLotId: Number(lot.id),
          lotNumber: lot.lotNumber ?? undefined,
          quantity: qty,
          unitCost: Number(lot.costPrice ?? 0),
          currency: 'UZS',
          exchangeRate: 1,
          movedAt: now,
          notes: `Tovar kirimi #${doc.documentNumber} bekor qilindi`,
          counterpartyType: doc.supplierId ? 'supplier' : undefined,
          counterpartyId: doc.supplierId ?? undefined,
        });
      }
      await reversePurchaseReceiptLedgerEntriesIfAvailable({
        qr,
        logger: this.logger,
        userId,
        receiptId: id,
        transactionDate: doc.receivedAt,
        notes: `Kirim #${doc.documentNumber} bekor qilindi — teskari yozuv`,
      });
      await qr.query(
        `UPDATE stock_lot          SET "isActive" = false, "deletedAt" = NOW(), "deletedBy" = $1          WHERE purchase_receipt_id = $2 AND "isActive" = true`,
        [userId, id],
      );
      await qr.query(
        `UPDATE stock_lot_ownership slo          SET "isActive" = false, "deletedAt" = NOW(), "deletedBy" = $1          WHERE slo.stock_lot_id IN (            SELECT sl.id            FROM stock_lot sl            WHERE sl.purchase_receipt_id = $2          )            AND slo."isActive" = true`,
        [userId, id],
      );
      await qr.query(
        `UPDATE purchase_receipt          SET status = 'cancelled', "updatedAt" = NOW(), "updatedBy" = $1          WHERE id = $2`,
        [userId, id],
      );
      await qr.commitTransaction();
    } catch (error) {
      await qr.rollbackTransaction();
      throw error;
    } finally {
      await qr.release();
    }
    return this.findOneWithActiveLines(id);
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
    const rows: Array<{ id: number | string }> = await this.dataSource.query(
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
  private async findOneWithActiveLines(id: number): Promise<PurchaseReceipt> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) {
      throw new NotFoundException('Kirim hujjati topilmadi');
    }
    doc.lines = await this.lineRepo.find({
      where: { purchaseReceiptId: id, isActive: true },
      order: { id: 'ASC' },
    });
    return doc;
  }
  private async insertStockMovement(
    qr: QueryRunner,
    params: {
      userId: string;
      warehouseId: number;
      bookVariantId: number;
      direction: 'IN' | 'OUT';
      sourceType:
        | 'purchase_receipt'
        | 'inventory_document'
        | 'supplier_return'
        | 'sale'
        | 'sale_return'
        | 'manual';
      sourceId: number;
      sourceLineId?: number;
      stockLotId?: number;
      lotNumber?: string;
      quantity: number;
      unitCost?: number;
      currency?: 'UZS' | 'USD' | 'CARD';
      exchangeRate?: number;
      movedAt: Date;
      notes?: string;
      counterpartyType?: 'supplier' | 'customer' | 'employee' | 'branch';
      counterpartyId?: number;
    },
  ): Promise<void> {
    const quantity = Number(params.quantity ?? 0);
    if (!Number.isFinite(quantity) || quantity <= 0) return;
    const unitCost = Number(params.unitCost ?? 0);
    const exchangeRate = Number(params.exchangeRate ?? 1);
    const normalizedUnitCost =
      Number.isFinite(unitCost) && unitCost > 0 ? unitCost : 0;
    const normalizedExchangeRate =
      Number.isFinite(exchangeRate) && exchangeRate > 0 ? exchangeRate : 1;
    const amountInUzs = normalizedUnitCost * quantity * normalizedExchangeRate;
    await qr.query(
      `       INSERT INTO stock_movement         (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,          stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,          counterparty_type, counterparty_id, moved_at, notes,          "isActive", "createdAt", "updatedAt", "createdBy")       VALUES         ($1, $2, $3, $4, $5, $6,          $7, $8, $9, $10, $11, $12, $13,          $14, $15, $16, $17,          true, NOW(), NOW(), $18)       `,
      [
        Number(params.warehouseId ?? 1) > 0 ? Number(params.warehouseId) : 1,
        params.bookVariantId,
        params.direction,
        params.sourceType,
        params.sourceId,
        params.sourceLineId ?? null,
        params.stockLotId ?? null,
        params.lotNumber ?? null,
        quantity.toFixed(3),
        normalizedUnitCost > 0 ? normalizedUnitCost.toFixed(2) : null,
        params.currency ?? 'UZS',
        normalizedExchangeRate.toFixed(4),
        amountInUzs > 0 ? amountInUzs.toFixed(2) : null,
        params.counterpartyType ?? null,
        params.counterpartyId ?? null,
        params.movedAt,
        params.notes ?? null,
        params.userId,
      ],
    );
  }
}
