import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { InventoryDocument } from '../entities/inventory-document.entity';
import { InventoryDocumentLine } from '../entities/inventory-document-line.entity';
import { InventoryDocumentService } from './inventory-document.service';
import { ConfirmInventoryDocumentDto } from '../dto/confirm-inventory-document.dto';

type PriceRow = {
  costPrice: string;
  wholesalePrice: string;
  salePrice: string;
  retailPrice: string;
};

type RecheckChangedLine = {
  lineId: number;
  bookVariantId: number;
  title: string;
  previousSystemQuantity: number;
  latestSystemQuantity: number;
  deltaSinceSnapshot: number;
};

type LineDeltaRow = {
  bookVariantId: number | string;
  deltaQuantityTotal: string;
};

@Injectable()
export class InventoryDocumentConfirmService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(InventoryDocument)
    private readonly repo: Repository<InventoryDocument>,
    @InjectRepository(InventoryDocumentLine)
    private readonly lineRepo: Repository<InventoryDocumentLine>,
    private readonly inventoryDocumentService: InventoryDocumentService,
  ) {}

  async confirm(
    id: number,
    userId: string,
    _dto?: ConfirmInventoryDocumentDto,
  ): Promise<InventoryDocument> {
    const force = true;
    let conflictPayload:
      | {
          code: string;
          message: string;
          inventoryDocumentId: number;
          changedLines: RecheckChangedLine[];
        }
      | null = null;

    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      const doc = await qr.manager.findOne(InventoryDocument, {
        where: { id, isActive: true },
        lock: { mode: 'pessimistic_write' },
      });
      if (!doc) throw new NotFoundException('Inventarizatsiya hujjati topilmadi');

      if (doc.status !== 'in_progress') {
        throw new BadRequestException(
          "Faqat 'in_progress' holatdagi inventarizatsiyani tasdiqlash mumkin",
        );
      }

      const lines = await qr.manager.find(InventoryDocumentLine, {
        where: { inventoryDocumentId: id, isActive: true },
        order: { id: 'ASC' },
        lock: { mode: 'pessimistic_write' },
      });

      if (lines.length === 0) {
        throw new BadRequestException(
          "Hujjatda kamida bitta satr bo'lishi kerak",
        );
      }

      const variantIds = Array.from(
        new Set(lines.map((line) => Number(line.bookVariantId))),
      );
      const latestSnapshotRows =
        await this.inventoryDocumentService.getVariantSnapshot(
          doc.warehouseId,
          variantIds,
        );
      const latestSnapshotByVariant = new Map(
        latestSnapshotRows.map((row) => [Number(row.bookVariantId), row]),
      );

      const changedLines: RecheckChangedLine[] = [];
      for (const line of lines) {
        const latestRow = latestSnapshotByVariant.get(Number(line.bookVariantId));
        if (!latestRow) {
          throw new BadRequestException(
            `Mahsulot topilmadi yoki faol emas: variant #${line.bookVariantId}`,
          );
        }

        const previousSystemQuantity = Number(line.systemQuantity ?? 0);
        const latestSystemQuantity = Number(latestRow.systemQuantity ?? 0);
        if (previousSystemQuantity !== latestSystemQuantity) {
          changedLines.push({
            lineId: line.id,
            bookVariantId: Number(line.bookVariantId),
            title: line.title,
            previousSystemQuantity,
            latestSystemQuantity,
            deltaSinceSnapshot: latestSystemQuantity - previousSystemQuantity,
          });
        }
      }

      if (changedLines.length > 0 && !force) {
        await qr.manager.query(
          `UPDATE inventory_document
           SET recheck_required = true,
               last_recheck_at = NOW(),
               "updatedAt" = NOW(),
               "updatedBy" = $1
           WHERE id = $2`,
          [userId, id],
        );

        await qr.commitTransaction();
        conflictPayload = {
          code: 'INVENTORY_RECHECK_REQUIRED',
          message:
            "Qoldiq o'zgargan. Oxirgi holat bilan qayta tasdiqlang (force=true).",
          inventoryDocumentId: id,
          changedLines,
        };
      } else {
        await qr.manager.query(
          `DELETE FROM inventory_document_delta
           WHERE inventory_document_id = $1
             AND NOT (book_variant_id = ANY($2::int[]))`,
          [id, variantIds],
        );

        const startedAtIso =
          doc.inProgressStartedAt instanceof Date &&
          !Number.isNaN(doc.inProgressStartedAt.getTime())
            ? doc.inProgressStartedAt.toISOString()
            : new Date(doc.createdAt).toISOString();

        await qr.manager.query(
          `INSERT INTO inventory_document_delta (
             "inventory_document_id",
             "inventory_document_line_id",
             "stock_movement_id",
             "warehouse_id",
             "book_variant_id",
             "delta_quantity",
             "movement_direction",
             "movement_source_type",
             "movement_source_id",
             "moved_at",
             "note",
             "createdAt",
             "createdBy",
             "updatedAt",
             "updatedBy",
             "isActive"
           )
           SELECT
             $1 AS "inventory_document_id",
             l.id AS "inventory_document_line_id",
             sm.id AS "stock_movement_id",
             $2 AS "warehouse_id",
             sm.book_variant_id AS "book_variant_id",
             CASE
               WHEN sm.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN sm.quantity
               ELSE (-1 * sm.quantity)
             END AS "delta_quantity",
             CASE
               WHEN sm.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN 'IN'
               ELSE 'OUT'
             END AS "movement_direction",
             CASE sm.source_type
               WHEN 'sale' THEN 'warehouse_sale'
               WHEN 'sale_return' THEN 'warehouse_sale_return'
               WHEN 'purchase_receipt' THEN 'warehouse_purchase_receipt'
               WHEN 'supplier_return' THEN 'warehouse_supplier_return'
               WHEN 'branch_replenishment' THEN 'warehouse_branch_replenishment'
               WHEN 'manual' THEN 'warehouse_manual'
               ELSE 'warehouse_inventory'
             END AS "movement_source_type",
             sm.source_id AS "movement_source_id",
             COALESCE(sm.moved_at, sm."createdAt", NOW()) AS "moved_at",
             CONCAT('backfill-delta from stock_movement#', sm.id::text) AS "note",
             NOW(),
             CAST($3 AS varchar),
             NOW(),
             CAST($3 AS varchar),
             true
           FROM stock_movement sm
           INNER JOIN inventory_document_line l
             ON l.inventory_document_id = $1
            AND l.book_variant_id = sm.book_variant_id
            AND l."isActive" = true
           WHERE sm."isActive" = true
             AND sm.warehouse_id = $2
             AND sm.book_variant_id = ANY($4::int[])
             AND sm.source_type <> 'inventory_document'
             AND COALESCE(sm.moved_at, sm."createdAt", NOW()) >= $5::timestamptz
             AND COALESCE(sm.moved_at, sm."createdAt", NOW()) <= NOW()
             AND NOT EXISTS (
               SELECT 1
               FROM inventory_document_delta d
               WHERE d.inventory_document_id = $1
                 AND d.stock_movement_id = sm.id
                 AND d."isActive" = true
             )
           ON CONFLICT ("inventory_document_id", "stock_movement_id", "inventory_document_line_id")
           DO NOTHING`,
          [id, doc.warehouseId, userId, variantIds, startedAtIso],
        );

        const deltaRows = await qr.manager.query<LineDeltaRow[]>(
          `SELECT
             d.book_variant_id AS "bookVariantId",
             COALESCE(SUM(d.delta_quantity), 0)::numeric(14,3)::text AS "deltaQuantityTotal"
           FROM inventory_document_delta d
           WHERE d.inventory_document_id = $1
             AND d."isActive" = true
             AND d.book_variant_id = ANY($2::int[])
           GROUP BY d.book_variant_id`,
          [id, variantIds],
        );
        const deltaByVariant = new Map<number, number>(
          deltaRows.map((row) => [
            Number(row.bookVariantId),
            Number(row.deltaQuantityTotal ?? 0),
          ]),
        );

        await qr.manager.query(
          `UPDATE inventory_document
           SET status = 'confirmed',
               confirmed_at = NOW(),
               confirmed_by = $1,
               recheck_required = false,
               last_recheck_at = NOW(),
               "updatedAt" = NOW(),
               "updatedBy" = $1
           WHERE id = $2`,
          [userId, id],
        );

        for (const line of lines) {
          const latestRow = latestSnapshotByVariant.get(Number(line.bookVariantId));
          if (!latestRow) {
            throw new BadRequestException(
              `Mahsulot topilmadi yoki faol emas: variant #${line.bookVariantId}`,
            );
          }

          const originalSystemQty = Number(line.systemQuantity ?? 0);
          const latestSystemQty = Number(latestRow.systemQuantity ?? 0);
          const countedQty = Number(line.countedQuantity ?? 0);
          const capturedDeltaSinceSnapshot =
            deltaByVariant.get(Number(line.bookVariantId)) ?? 0;
          const latestDeltaSinceSnapshot =
            latestSystemQty - originalSystemQty;
          const deltaSinceSnapshot = Number.isFinite(latestDeltaSinceSnapshot)
            ? latestDeltaSinceSnapshot
            : capturedDeltaSinceSnapshot;
          const effectiveCountedQty = Math.max(
            0,
            Math.round(countedQty + deltaSinceSnapshot),
          );
          const unitCost = Number(latestRow.unitCost ?? line.unitCost ?? 0);
          // Adjustment applies against the latest real stock,
          // but "difference" (Farq) must remain snapshot vs manually counted.
          const adjustmentDiff = effectiveCountedQty - latestSystemQty;
          const reportDiff = countedQty - originalSystemQty;

          await qr.manager.query(
            `UPDATE inventory_document_line
             SET system_quantity = $1,
                 counted_quantity = $2,
                 difference_quantity = $3,
                 difference_amount = $4,
                 unit_cost = $5,
                 "updatedAt" = NOW(),
                 "updatedBy" = $6
             WHERE id = $7`,
            [
              originalSystemQty,
              countedQty,
              reportDiff,
              (reportDiff * unitCost).toFixed(2),
              unitCost.toFixed(2),
              userId,
              line.id,
            ],
          );

          if (adjustmentDiff < 0) {
            await this.consumeWarehouseStockLots(
              qr.manager,
              doc.warehouseId,
              line.bookVariantId,
              Math.abs(adjustmentDiff),
              doc.documentNumber,
              doc.id,
              line.id,
              doc.countedAt ?? new Date(),
              userId,
            );
          } else if (adjustmentDiff > 0) {
            await this.createPositiveAdjustmentLot(
              qr.manager,
              doc.warehouseId,
              line,
              adjustmentDiff,
              doc.documentNumber,
              doc.id,
              doc.countedAt ?? new Date(),
              unitCost,
              line.id,
              userId,
            );
          }
        }

        await qr.manager.query(
          `UPDATE book_variant
           SET last_inventoried_at = $1,
               last_inventory_document_id = $2,
               last_inventoried_by = $3,
               "updatedAt" = NOW(),
               "updatedBy" = $3
           WHERE id = ANY($4::int[])
             AND "isActive" = true`,
          [doc.countedAt ?? new Date(), id, userId, variantIds],
        );

        await qr.commitTransaction();
      }
    } catch (error) {
      if (qr.isTransactionActive) {
        await qr.rollbackTransaction();
      }
      throw error;
    } finally {
      await qr.release();
    }

    if (conflictPayload) {
      throw new ConflictException(conflictPayload);
    }

    return this.findOrFail(id);
  }

  private async findOrFail(id: number): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Inventarizatsiya hujjati topilmadi');
    doc.lines = await this.lineRepo.find({
      where: { inventoryDocumentId: id, isActive: true },
      order: { id: 'ASC' },
    });
    return doc;
  }

  private async consumeWarehouseStockLots(
    tx: EntityManager,
    warehouseId: number,
    bookVariantId: number,
    quantity: number,
    documentNumber: string,
    inventoryDocumentId: number,
    inventoryDocumentLineId: number,
    movedAt: Date,
    userId: string,
  ): Promise<void> {
    let remaining = quantity;
    const lots = await tx.query<
      Array<{
        id: number | string;
        quantity: number | string;
        costPrice: number | string;
        lotNumber: string | null;
      }>
    >(
      `SELECT sl.id,
              sl.quantity,
              sl.cost_price AS "costPrice",
              sl.lot_number AS "lotNumber"
       FROM stock_lot sl
       INNER JOIN stock_lot_ownership slo
         ON slo.stock_lot_id = sl.id
        AND slo."isActive" = true
        AND slo.owner_type = 'warehouse'
        AND slo.owner_id = $2
       WHERE sl."isActive" = true
         AND sl.book_variant_id = $1
         AND COALESCE(sl.quantity, 0) > 0
       ORDER BY sl.received_at ASC, sl.id ASC
       FOR UPDATE`,
      [bookVariantId, warehouseId],
    );

    for (const lot of lots) {
      if (remaining <= 0) break;

      const lotQty = Number(lot.quantity ?? 0);
      if (!Number.isFinite(lotQty) || lotQty <= 0) continue;

      const takeQty = Math.min(lotQty, remaining);
      const nextQty = lotQty - takeQty;

      await tx.query(
        `UPDATE stock_lot
         SET quantity = $1, "updatedAt" = NOW()
         WHERE id = $2`,
        [nextQty, Number(lot.id)],
      );

      await this.insertStockMovement(tx, {
        userId,
        warehouseId,
        bookVariantId,
        direction: 'OUT',
        sourceType: 'inventory_document',
        sourceId: inventoryDocumentId,
        sourceLineId: inventoryDocumentLineId,
        stockLotId: Number(lot.id),
        lotNumber: lot.lotNumber ?? undefined,
        quantity: takeQty,
        unitCost: Number(lot.costPrice ?? 0),
        movedAt,
        notes: `Inventarizatsiya #${documentNumber} (kamomad)`,
      });

      remaining -= takeQty;
    }

    if (remaining > 0) {
      const shortageMessage =
        `Inventarizatsiya #${documentNumber}: variant ${bookVariantId} ` +
        `uchun qoldiq yetarli emas (kamomad=${remaining})`;
      throw new BadRequestException(
        shortageMessage,
      );
    }
  }

  private async createPositiveAdjustmentLot(
    tx: EntityManager,
    warehouseId: number,
    line: InventoryDocumentLine,
    quantity: number,
    documentNumber: string,
    inventoryDocumentId: number,
    receivedAt: Date,
    fallbackCost: number,
    inventoryDocumentLineId: number,
    userId: string,
  ): Promise<void> {
    const latest = await tx.query<PriceRow[]>(
      `SELECT
         sl.cost_price AS "costPrice",
         sl.wholesale_price AS "wholesalePrice",
         sl.sale_price AS "salePrice",
         sl.retail_price AS "retailPrice"
       FROM stock_lot sl
       INNER JOIN stock_lot_ownership slo
         ON slo.stock_lot_id = sl.id
        AND slo."isActive" = true
        AND slo.owner_type = 'warehouse'
        AND slo.owner_id = $2
       WHERE sl."isActive" = true
         AND sl.book_variant_id = $1
       ORDER BY sl.received_at DESC, sl.id DESC
       LIMIT 1`,
      [line.bookVariantId, warehouseId],
    );

    const price = latest[0];
    const basePrice = Number.isFinite(fallbackCost) ? fallbackCost : 0;
    const costPrice = Number(price?.costPrice ?? basePrice).toFixed(2);
    const wholesalePrice = Number(price?.wholesalePrice ?? basePrice).toFixed(
      2,
    );
    const salePrice = Number(price?.salePrice ?? basePrice).toFixed(2);
    const retailPrice = Number(price?.retailPrice ?? basePrice).toFixed(2);

    const insertedLots = await tx.query<Array<{ id: number | string }>>(
      `INSERT INTO stock_lot
         (book_variant_id, quantity, cost_price, wholesale_price, sale_price,
          retail_price, lot_number, received_at,
          "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true, NOW(), NOW(), $9)
       RETURNING id`,
      [
        line.bookVariantId,
        quantity,
        costPrice,
        wholesalePrice,
        salePrice,
        retailPrice,
        `INV-${documentNumber}-${line.bookVariantId}`,
        receivedAt,
        userId,
      ],
    );

    const stockLotId = Number(insertedLots[0]?.id ?? 0);
    if (!Number.isInteger(stockLotId) || stockLotId <= 0) {
      throw new BadRequestException(
        'Inventarizatsiya bo‘yicha yangi stock_lot yaratilmadi',
      );
    }

    await tx.query(
      `INSERT INTO stock_lot_ownership
         (stock_lot_id, owner_type, owner_id, "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES ($1, 'warehouse', $2, true, NOW(), NOW(), $3)`,
      [stockLotId, warehouseId, userId],
    );

    await this.insertStockMovement(tx, {
      userId,
      warehouseId,
      bookVariantId: Number(line.bookVariantId),
      direction: 'IN',
      sourceType: 'inventory_document',
      sourceId: inventoryDocumentId,
      sourceLineId: inventoryDocumentLineId,
      stockLotId,
      lotNumber: `INV-${documentNumber}-${line.bookVariantId}`,
      quantity,
      unitCost: Number(costPrice ?? 0),
      movedAt: receivedAt,
      notes: `Inventarizatsiya #${documentNumber} (ortiqcha)`,
    });
  }

  private async insertStockMovement(
    tx: EntityManager,
    params: {
      userId: string;
      warehouseId: number;
      bookVariantId: number;
      direction: 'IN' | 'OUT';
      sourceType:
        | 'inventory_document'
        | 'purchase_receipt'
        | 'sale'
        | 'sale_return'
        | 'supplier_return'
        | 'manual';
      sourceId: number;
      sourceLineId?: number;
      stockLotId?: number;
      lotNumber?: string;
      quantity: number;
      unitCost?: number;
      movedAt: Date;
      notes?: string;
    },
  ): Promise<void> {
    const quantity = Number(params.quantity ?? 0);
    if (!Number.isFinite(quantity) || quantity <= 0) return;

    const unitCost = Number(params.unitCost ?? 0);
    const normalizedUnitCost =
      Number.isFinite(unitCost) && unitCost > 0 ? unitCost : 0;
    const amountInUzs = normalizedUnitCost * quantity;

    await tx.query(
      `INSERT INTO stock_movement
         (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
          stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
          moved_at, notes, "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES
         ($1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, 'UZS', 1, $11,
          $12, $13, true, NOW(), NOW(), $14)`,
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
        amountInUzs > 0 ? amountInUzs.toFixed(2) : null,
        params.movedAt,
        params.notes ?? null,
        params.userId,
      ],
    );
  }
}
