import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { InventoryDocument } from '../entities/inventory-document.entity';
import { InventoryDocumentLine } from '../entities/inventory-document-line.entity';
import { InventoryDocumentService } from './inventory-document.service';
import { ConfirmInventoryDocumentDto } from '../dto/confirm-inventory-document.dto';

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
    _dto: ConfirmInventoryDocumentDto | undefined,
    actorBranchId: number,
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
        where: { id, isActive: true, branchId: actorBranchId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!doc) {
        throw new NotFoundException('Fillial inventarizatsiya hujjati topilmadi');
      }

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
          doc.branchId,
          variantIds,
        );
      const latestSnapshotByVariant = new Map(
        latestSnapshotRows.map((row) => [Number(row.bookVariantId), row]),
      );

      const changedLines: RecheckChangedLine[] = [];
      for (const line of lines) {
        const latestRow = latestSnapshotByVariant.get(Number(line.bookVariantId));
        const previousSystemQuantity = Number(line.systemQuantity ?? 0);
        const latestSystemQuantity = Number(latestRow?.systemQuantity ?? 0);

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
          `UPDATE branch_inventory_document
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
          `DELETE FROM branch_inventory_document_delta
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
          `INSERT INTO branch_inventory_document_delta (
             "inventory_document_id",
             "inventory_document_line_id",
             "branch_inventory_id",
             "branch_id",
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
             NULL AS "branch_inventory_id",
             $2 AS "branch_id",
             im.book_variant_id AS "book_variant_id",
             CASE
               WHEN im.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN im.quantity
               ELSE (-1 * im.quantity)
             END AS "delta_quantity",
             CASE
               WHEN im.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN 'IN'
               ELSE 'OUT'
             END AS "movement_direction",
             CASE im.source_type
               WHEN 'sale' THEN 'branch_sale'
               WHEN 'sale_return' THEN 'branch_sale_return'
               WHEN 'branch_replenishment' THEN 'branch_replenishment'
               WHEN 'manual' THEN 'branch_manual'
               ELSE 'branch_inventory'
             END AS "movement_source_type",
             im.source_id AS "movement_source_id",
             COALESCE(im.moved_at, im."createdAt", NOW()) AS "moved_at",
             CONCAT('backfill-delta from inventory_movement#', im.id::text) AS "note",
             NOW(),
             CAST($3 AS varchar),
             NOW(),
             CAST($3 AS varchar),
             true
           FROM inventory_movement im
           INNER JOIN branch_inventory_document_line l
             ON l.inventory_document_id = $1
            AND l.book_variant_id = im.book_variant_id
            AND l."isActive" = true
           LEFT JOIN branch_sale_document bsd
             ON im.source_type = 'sale'
            AND bsd.id = im.source_id
            AND bsd.branch_id = $2
            AND bsd."isActive" = true
           LEFT JOIN branch_sale_return_document bsrd
             ON im.source_type = 'sale_return'
            AND bsrd.id = im.source_id
            AND bsrd.branch_id = $2
            AND bsrd."isActive" = true
           LEFT JOIN branch_replenishment_request brr
             ON im.source_type = 'branch_replenishment'
            AND brr.id = im.source_id
            AND brr.branch_id = $2
            AND brr."isActive" = true
           WHERE im."isActive" = true
             AND im.book_variant_id = ANY($4::int[])
             AND COALESCE(im.moved_at, im."createdAt", NOW()) >= $5::timestamptz
             AND COALESCE(im.moved_at, im."createdAt", NOW()) <= NOW()
             AND (
               (im.source_type = 'sale' AND bsd.id IS NOT NULL)
               OR (im.source_type = 'sale_return' AND bsrd.id IS NOT NULL)
               OR (im.source_type = 'branch_replenishment' AND brr.id IS NOT NULL)
               OR (
                 im.source_type = 'manual'
                 AND COALESCE(im."createdBy", '') = CAST($3 AS varchar)
               )
             )
             AND NOT EXISTS (
               SELECT 1
               FROM branch_inventory_document_delta d
               WHERE d.inventory_document_id = $1
                 AND d.book_variant_id = im.book_variant_id
                 AND d."isActive" = true
                 AND d.movement_source_type = CASE im.source_type
                   WHEN 'sale' THEN 'branch_sale'
                   WHEN 'sale_return' THEN 'branch_sale_return'
                   WHEN 'branch_replenishment' THEN 'branch_replenishment'
                   WHEN 'manual' THEN 'branch_manual'
                   ELSE 'branch_inventory'
                 END
                 AND COALESCE(d.movement_source_id, 0) = COALESCE(im.source_id, 0)
             )`,
          [id, doc.branchId, userId, variantIds, startedAtIso],
        );

        const deltaRows = await qr.manager.query<LineDeltaRow[]>(
          `SELECT
             d.book_variant_id AS "bookVariantId",
             COALESCE(SUM(d.delta_quantity), 0)::numeric(14,3)::text AS "deltaQuantityTotal"
           FROM branch_inventory_document_delta d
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
          `UPDATE branch_inventory_document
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
          const originalSystemQty = Number(line.systemQuantity ?? 0);
          const countedQty = Number(line.countedQuantity ?? 0);
          const deltaSinceSnapshot =
            deltaByVariant.get(Number(line.bookVariantId)) ?? 0;
          const effectiveCountedQty = Math.max(
            0,
            Math.round(countedQty + deltaSinceSnapshot),
          );
          const unitCost = Number(latestRow?.unitCost ?? line.unitCost ?? 0);
          const reportDiff = countedQty - originalSystemQty;

          await qr.manager.query(
            `UPDATE branch_inventory_document_line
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

          const inventoryRows = await qr.manager.query<
            Array<{ id: number | string }>
          >(
            `SELECT id
             FROM branch_inventory
             WHERE branch_id = $1
               AND book_variant_id = $2
               AND "isActive" = true
               AND "deletedAt" IS NULL
             ORDER BY id ASC`,
            [doc.branchId, Number(line.bookVariantId)],
          );

          if (inventoryRows.length > 0) {
            await qr.manager.query(
              `UPDATE branch_inventory
               SET on_hand_quantity = 0,
                   last_movement_at = NOW(),
                   "updatedAt" = NOW(),
                   "updatedBy" = $1
               WHERE branch_id = $2
                 AND book_variant_id = $3
                 AND "isActive" = true
                 AND "deletedAt" IS NULL`,
              [userId, doc.branchId, Number(line.bookVariantId)],
            );

            await qr.manager.query(
              `UPDATE branch_inventory
               SET on_hand_quantity = $1,
                   warehouse_purchase_price = $2,
                   last_movement_at = NOW(),
                   "updatedAt" = NOW(),
                   "updatedBy" = $3
               WHERE id = $4`,
              [
                effectiveCountedQty,
                unitCost.toFixed(2),
                userId,
                Number(inventoryRows[0]?.id),
              ],
            );
          } else {
            await qr.manager.query(
              `INSERT INTO branch_inventory
                ("createdAt", "createdBy", "updatedAt", "updatedBy", "isActive",
                 branch_id, book_variant_id, on_hand_quantity, reserved_quantity,
                 warehouse_purchase_price, selling_price, sale_price, retail_price, inventory_type, last_movement_at)
               VALUES
                (NOW(), $1, NOW(), $1, true,
                 $2, $3, $4, 0,
                 $5, NULL, NULL, NULL, 'sale', NOW())`,
              [
                userId,
                doc.branchId,
                Number(line.bookVariantId),
                effectiveCountedQty,
                unitCost.toFixed(2),
              ],
            );
          }
        }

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

    return this.findOrFail(id, actorBranchId);
  }

  private async findOrFail(
    id: number,
    actorBranchId: number,
  ): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({
      where: { id, isActive: true, branchId: actorBranchId },
    });
    if (!doc) {
      throw new NotFoundException('Fillial inventarizatsiya hujjati topilmadi');
    }

    doc.lines = await this.lineRepo.find({
      where: { inventoryDocumentId: id, isActive: true },
      order: { id: 'ASC' },
    });

    return doc;
  }
}
