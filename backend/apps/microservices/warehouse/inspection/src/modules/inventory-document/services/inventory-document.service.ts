import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { InventoryDocument } from '../entities/inventory-document.entity';
import { InventoryDocumentLine } from '../entities/inventory-document-line.entity';
import { InventoryDocumentDelta } from '../entities/inventory-document-delta.entity';
import { CreateInventoryDocumentDto } from '../dto/create-inventory-document.dto';
import { UpdateInventoryDocumentDto } from '../dto/update-inventory-document.dto';
import { InventoryDocumentLineInputDto } from '../dto/inventory-document-line-input.dto';
import { InventoryDocumentQueryDto } from '../dto/inventory-document-query.dto';
import {
  type InventoryDocumentListItemDto,
  type InventoryDocumentListResponseDto,
} from '../dto/inventory-document-list-response.dto';
import {
  InventoryDocumentLiveStateLineDto,
  InventoryDocumentLiveStateResponseDto,
  InventoryDocumentLiveStateSummaryDto,
} from '../dto/inventory-document-live-state-response.dto';
import {
  InventoryDocumentMovementItemDto,
  InventoryDocumentMovementsResponseDto,
} from '../dto/inventory-document-movements-response.dto';
import { toInventoryDocumentListItem } from '../transformers/inventory-document.transformer';

type UserContext = {
  id?: number | string;
  username?: string;
  name?: string;
  surname?: string;
};

export type VariantSnapshotRow = {
  bookVariantId: string | number;
  code: string;
  title: string;
  unit: string | null;
  systemQuantity: string | number;
  unitCost: string | number;
};

type LineDeltaTotalRow = {
  bookVariantId: number | string;
  deltaQuantity: string;
};

type MovementRow = {
  id: number | string;
  inventoryDocumentLineId: number | string;
  bookVariantId: number | string;
  code: string | null;
  title: string | null;
  deltaQuantity: string | number;
  movementDirection: string | null;
  movementSourceType: string | null;
  movementSourceId: number | string | null;
  movedAt: Date | string;
  note: string | null;
};

type MovementQuantityRow = {
  sourceType: string;
  sourceId: number | string;
  bookVariantId: number | string;
  quantity: string;
};

@Injectable()
export class InventoryDocumentService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(InventoryDocument)
    private readonly repo: Repository<InventoryDocument>,
    @InjectRepository(InventoryDocumentLine)
    private readonly lineRepo: Repository<InventoryDocumentLine>,
    @InjectRepository(InventoryDocumentDelta)
    private readonly deltaRepo: Repository<InventoryDocumentDelta>,
  ) {}

  async findAll(
    query: InventoryDocumentQueryDto,
  ): Promise<InventoryDocumentListResponseDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const offset = (page - 1) * limit;

    const conditions: string[] = ['d."isActive" = true'];
    const params: Array<string | number> = [];

    if (query.status) {
      params.push(query.status);
      conditions.push(`d.status = $${params.length}`);
    }

    if (query.warehouseId) {
      params.push(query.warehouseId);
      conditions.push(`d.warehouse_id = $${params.length}`);
    }

    const where = conditions.join(' AND ');

    type CountRow = { total: string };
    const [{ total }] = await this.repo.manager.query<CountRow[]>(
      `SELECT COUNT(*)::text AS total
       FROM inventory_document d
       WHERE ${where}`,
      params,
    );

    params.push(limit);
    const limitIdx = params.length;
    params.push(offset);
    const offsetIdx = params.length;

    const rows = await this.repo.manager.query<InventoryDocumentListItemDto[]>(
      `SELECT
         d.id,
         d.document_number AS "documentNumber",
         d.status,
         d.warehouse_id AS "warehouseId",
         d.counted_at AS "countedAt",
         d."createdAt",
         COALESCE(agg.line_count, 0) AS "lineCount",
         COALESCE(agg.diff_qty, 0) AS "differenceQuantityTotal",
         COALESCE(agg.diff_amount, '0') AS "differenceAmountTotal"
       FROM inventory_document d
       LEFT JOIN LATERAL (
         SELECT
           COUNT(*)::integer AS line_count,
           COALESCE(SUM(l.difference_quantity), 0)::integer AS diff_qty,
           COALESCE(SUM(l.difference_amount), 0)::numeric(14,2)::text AS diff_amount
         FROM inventory_document_line l
         WHERE l.inventory_document_id = d.id
           AND l."isActive" = true
       ) agg ON true
       WHERE ${where}
       ORDER BY d."createdAt" DESC
       LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
      params,
    );

    return {
      data: rows.map(toInventoryDocumentListItem),
      total: Number(total ?? 0),
      page,
      limit,
    };
  }

  async findOne(id: number): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Inventarizatsiya hujjati topilmadi');

    doc.lines = await this.lineRepo.find({
      where: { inventoryDocumentId: id, isActive: true },
      order: { id: 'ASC' },
    });

    return doc;
  }

  async create(
    dto: CreateInventoryDocumentDto,
    user?: UserContext,
  ): Promise<InventoryDocument> {
    const targetWarehouseId = dto.warehouseId ?? 1;
    const existingInProgress = await this.repo.findOne({
      where: {
        isActive: true,
        warehouseId: targetWarehouseId,
        status: 'in_progress',
      },
      order: { id: 'DESC' },
    });
    if (existingInProgress) {
      throw new BadRequestException(
        `Jarayonda bo'lgan inventarizatsiya mavjud: ${existingInProgress.documentNumber}`,
      );
    }

    const countedAt = new Date(dto.countedAt);
    if (Number.isNaN(countedAt.getTime())) {
      throw new BadRequestException("countedAt noto'g'ri formatda");
    }

    const year = countedAt.getFullYear();
    const countThisYear = await this.repo
      .createQueryBuilder('d')
      .where('EXTRACT(YEAR FROM d.counted_at) = :year', { year })
      .andWhere('d.warehouse_id = :warehouseId', {
        warehouseId: targetWarehouseId,
      })
      .getCount();

    const documentNumber = this.buildDocumentNumber(
      targetWarehouseId,
      year,
      countThisYear + 1,
    );

    const now = new Date();

    const doc = this.repo.create({
      documentNumber,
      status: 'in_progress',
      warehouseId: targetWarehouseId,
      countedAt,
      responsibleUserId: user?.id != null ? Number(user.id) : undefined,
      responsibleName: this.resolveResponsibleName(user),
      notes: dto.notes,
      inProgressStartedAt: now,
      snapshotTakenAt: now,
      recheckRequired: false,
    });

    const saved = await this.repo.save(doc);

    if (dto.lines !== undefined) {
      await this.replaceLines(
        saved.id,
        saved.warehouseId,
        dto.lines,
        String(user?.id ?? 'system'),
      );
    }

    return this.findOne(saved.id);
  }

  async update(
    id: number,
    dto: UpdateInventoryDocumentDto,
  ): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Inventarizatsiya hujjati topilmadi');

    if (doc.status !== 'in_progress') {
      throw new BadRequestException(
        "Faqat 'in_progress' holatdagi hujjatni tahrirlash mumkin",
      );
    }

    if (dto.countedAt !== undefined) {
      const countedAt = new Date(dto.countedAt);
      if (Number.isNaN(countedAt.getTime())) {
        throw new BadRequestException("countedAt noto'g'ri formatda");
      }
      doc.countedAt = countedAt;
    }

    if (dto.notes !== undefined) {
      doc.notes = dto.notes;
    }

    await this.repo.save(doc);

    if (dto.lines !== undefined) {
      await this.replaceLines(id, doc.warehouseId, dto.lines, 'system');
    }

    return this.findOne(id);
  }

  async start(id: number, _userId: string): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Inventarizatsiya hujjati topilmadi');

    if (doc.status === 'in_progress') {
      return this.findOne(id);
    }
    throw new BadRequestException(
      "Faqat 'in_progress' holatdagi inventarizatsiya mavjud",
    );
  }

  async cancel(id: number, userId: string): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({ where: { id, isActive: true } });
    if (!doc) throw new NotFoundException('Inventarizatsiya hujjati topilmadi');

    if (doc.status !== 'in_progress') {
      throw new BadRequestException(
        "Faqat 'in_progress' holatdagi inventarizatsiyani bekor qilish mumkin",
      );
    }

    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      await qr.manager.query(
        `UPDATE inventory_document
         SET status = 'cancelled',
             "updatedAt" = NOW(),
             "updatedBy" = $1
         WHERE id = $2`,
        [userId, id],
      );

      await qr.manager.query(
        `DELETE FROM inventory_document_delta
         WHERE inventory_document_id = $1`,
        [id],
      );

      await qr.commitTransaction();
    } catch (error) {
      await qr.rollbackTransaction();
      throw error;
    } finally {
      await qr.release();
    }

    return this.findOne(id);
  }

  async getLiveState(
    id: number,
  ): Promise<InventoryDocumentLiveStateResponseDto> {
    const doc = await this.findOne(id);
    const lines = doc.lines ?? [];
    const deltaByVariant = await this.getActiveDeltaTotalsByVariant(id);

    const lineDtos: InventoryDocumentLiveStateLineDto[] = lines.map((line) => {
      const snapshotQuantity = Number(line.systemQuantity ?? 0);
      const countedQuantity = Number(line.countedQuantity ?? 0);
      const deltaQuantity = deltaByVariant.get(Number(line.bookVariantId)) ?? 0;
      const liveSystemQuantity = snapshotQuantity + deltaQuantity;
      const differenceQuantity = countedQuantity - liveSystemQuantity;
      const unitCost = Number(line.unitCost ?? 0);

      return {
        lineId: line.id,
        bookVariantId: Number(line.bookVariantId),
        code: line.code,
        title: line.title,
        snapshotQuantity,
        deltaQuantity: this.roundTo3(deltaQuantity),
        liveSystemQuantity: this.roundTo3(liveSystemQuantity),
        countedQuantity,
        differenceQuantity: this.roundTo3(differenceQuantity),
        unitCost: Number.isFinite(unitCost) ? unitCost.toFixed(2) : '0.00',
        differenceAmount: (differenceQuantity * unitCost).toFixed(2),
      };
    });

    const summary = this.buildLiveSummary(lineDtos);

    return {
      documentId: doc.id,
      status: doc.status,
      warehouseId: Number(doc.warehouseId ?? 1),
      inProgressStartedAt: doc.inProgressStartedAt ?? undefined,
      snapshotTakenAt: doc.snapshotTakenAt ?? undefined,
      lastRecheckAt: doc.lastRecheckAt ?? undefined,
      recheckRequired: Boolean(doc.recheckRequired),
      summary,
      lines: lineDtos,
      generatedAt: new Date(),
    };
  }

  async getMovements(
    id: number,
  ): Promise<InventoryDocumentMovementsResponseDto> {
    const doc = await this.findOne(id);

    let rows = await this.dataSource.query<MovementRow[]>(
      `SELECT
         d.id AS id,
         d.inventory_document_line_id AS "inventoryDocumentLineId",
         d.book_variant_id AS "bookVariantId",
         COALESCE(NULLIF(l.sku, ''), '') AS code,
         COALESCE(NULLIF(l.title, ''), '') AS title,
         d.delta_quantity AS "deltaQuantity",
         d.movement_direction AS "movementDirection",
         d.movement_source_type AS "movementSourceType",
         d.movement_source_id AS "movementSourceId",
         d.moved_at AS "movedAt",
         d.note AS note
       FROM inventory_document_delta d
       LEFT JOIN inventory_document_line l
         ON l.id = d.inventory_document_line_id
       WHERE d.inventory_document_id = $1
         AND d."isActive" = true
       ORDER BY d.moved_at DESC, d.id DESC`,
      [id],
    );

    if (rows.length === 0) {
      const startedAtIso =
        doc.inProgressStartedAt instanceof Date &&
        !Number.isNaN(doc.inProgressStartedAt.getTime())
          ? doc.inProgressStartedAt.toISOString()
          : new Date(doc.createdAt).toISOString();
      const endedAtIso =
        doc.confirmedAt instanceof Date && !Number.isNaN(doc.confirmedAt.getTime())
          ? doc.confirmedAt.toISOString()
          : new Date().toISOString();

      rows = await this.dataSource.query<MovementRow[]>(
        `SELECT
           sm.id AS id,
           l.id AS "inventoryDocumentLineId",
           sm.book_variant_id AS "bookVariantId",
           COALESCE(NULLIF(l.sku, ''), '') AS code,
           COALESCE(NULLIF(l.title, ''), '') AS title,
           (
             CASE
               WHEN sm.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN sm.quantity
               ELSE (-1 * sm.quantity)
             END
           )::numeric(14,3)::text AS "deltaQuantity",
           CASE
             WHEN sm.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN 'IN'
             ELSE 'OUT'
           END AS "movementDirection",
           CASE sm.source_type
             WHEN 'sale' THEN 'warehouse_sale'
             WHEN 'sale_return' THEN 'warehouse_sale_return'
             WHEN 'purchase_receipt' THEN 'warehouse_purchase_receipt'
             WHEN 'supplier_return' THEN 'warehouse_supplier_return'
             WHEN 'branch_replenishment' THEN 'warehouse_branch_replenishment'
             WHEN 'manual' THEN 'warehouse_manual'
             ELSE 'warehouse_inventory'
           END AS "movementSourceType",
           sm.source_id AS "movementSourceId",
           COALESCE(sm.moved_at, sm."createdAt", NOW()) AS "movedAt",
           CONCAT('fallback from stock_movement#', sm.id::text) AS note
         FROM stock_movement sm
         INNER JOIN inventory_document_line l
           ON l.inventory_document_id = $1
          AND l.book_variant_id = sm.book_variant_id
          AND l."isActive" = true
         WHERE sm."isActive" = true
           AND sm.warehouse_id = $2
           AND sm.source_type <> 'inventory_document'
           AND COALESCE(sm.moved_at, sm."createdAt", NOW()) >= $3::timestamptz
           AND COALESCE(sm.moved_at, sm."createdAt", NOW()) <= $4::timestamptz
         ORDER BY COALESCE(sm.moved_at, sm."createdAt", NOW()) DESC, sm.id DESC`,
        [id, doc.warehouseId, startedAtIso, endedAtIso],
      );
    }

    const sourceQuantityMap = await this.getSourceQuantities(rows);
    const movements: InventoryDocumentMovementItemDto[] = rows.map((row) => {
      const deltaQuantity = this.roundTo3(Number(row.deltaQuantity ?? 0));
      const sourceType = this.normalizeMovementSourceType(
        String(row.movementSourceType ?? ''),
      );
      const sourceId =
        row.movementSourceId == null ? undefined : Number(row.movementSourceId);
      const bookVariantId = Number(row.bookVariantId);
      const sourceKey =
        sourceId == null ? null : `${sourceType}|${sourceId}|${bookVariantId}`;
      const quantityFromSource =
        sourceKey == null ? undefined : sourceQuantityMap.get(sourceKey);

      return {
        id: Number(row.id),
        inventoryDocumentLineId: Number(row.inventoryDocumentLineId),
        bookVariantId,
        code: String(row.code ?? ''),
        title: String(row.title ?? ''),
        deltaQuantity,
        quantity:
          quantityFromSource != null
            ? this.roundTo3(quantityFromSource)
            : this.roundTo3(Math.abs(deltaQuantity)),
        movementDirection: String(row.movementDirection ?? ''),
        movementSourceType: sourceType || undefined,
        movementSourceId: sourceId,
        movedAt: new Date(row.movedAt),
        note: row.note ?? undefined,
      };
    });

    return {
      documentId: doc.id,
      documentNumber: doc.documentNumber,
      status: doc.status,
      movements,
      generatedAt: new Date(),
    };
  }

  async getVariantSnapshot(
    warehouseId: number,
    variantIds: number[],
  ): Promise<VariantSnapshotRow[]> {
    if (!variantIds.length) return [];

    return this.dataSource.query<VariantSnapshotRow[]>(
      `SELECT
         bv.id AS "bookVariantId",
         bv.code,
         COALESCE(NULLIF(b.product_name, ''), b.title) AS title,
         COALESCE(NULLIF(b.unit::text, ''), 'dona') AS unit,
         COALESCE(stock.system_qty, 0)::integer AS "systemQuantity",
         COALESCE(stock.unit_cost, 0)::numeric(12,2)::text AS "unitCost"
       FROM book_variant bv
       INNER JOIN book b
         ON b.id = bv.book_id
        AND b."isActive" = true
       INNER JOIN LATERAL (
         SELECT
           COALESCE(SUM(sl.quantity), 0) AS system_qty,
           COALESCE(
             CASE
               WHEN SUM(sl.quantity) > 0
                 THEN SUM(sl.quantity * COALESCE(sl.cost_price, 0)::numeric) / SUM(sl.quantity)
               ELSE MAX(COALESCE(sl.cost_price, 0)::numeric)
             END,
             0
           ) AS unit_cost
         FROM stock_lot sl
         INNER JOIN stock_lot_ownership slo
           ON slo.stock_lot_id = sl.id
          AND slo."isActive" = true
          AND slo.owner_type = 'warehouse'
          AND slo.owner_id = $1
         WHERE sl."isActive" = true
           AND sl.book_variant_id = bv.id
       ) stock ON true
       WHERE bv."isActive" = true
         AND bv.id = ANY($2::int[])
       ORDER BY title ASC, bv.id ASC`,
      [warehouseId, variantIds],
    );
  }

  private async getActiveDeltaTotalsByVariant(
    inventoryDocumentId: number,
  ): Promise<Map<number, number>> {
    const rows = await this.deltaRepo.manager.query<LineDeltaTotalRow[]>(
      `SELECT
         d.book_variant_id AS "bookVariantId",
         COALESCE(SUM(d.delta_quantity), 0)::numeric(14,3)::text AS "deltaQuantity"
       FROM inventory_document_delta d
       WHERE d.inventory_document_id = $1
         AND d."isActive" = true
       GROUP BY d.book_variant_id`,
      [inventoryDocumentId],
    );

    const map = new Map<number, number>();
    for (const row of rows) {
      map.set(Number(row.bookVariantId), Number(row.deltaQuantity ?? 0));
    }

    return map;
  }

  private async getSourceQuantities(rows: MovementRow[]): Promise<Map<string, number>> {
    const sourceTypeToIds = new Map<string, Set<number>>();
    for (const row of rows) {
      const sourceId =
        row.movementSourceId == null ? null : Number(row.movementSourceId);
      const sourceType = this.normalizeMovementSourceType(
        String(row.movementSourceType ?? ''),
      );
      if (!sourceType || !sourceId || !Number.isFinite(sourceId)) continue;
      if (!sourceTypeToIds.has(sourceType)) sourceTypeToIds.set(sourceType, new Set());
      sourceTypeToIds.get(sourceType)?.add(sourceId);
    }

    if (sourceTypeToIds.size === 0) return new Map<string, number>();

    const saleIds = Array.from(sourceTypeToIds.get('warehouse_sale') ?? []);
    const saleReturnIds = Array.from(
      sourceTypeToIds.get('warehouse_sale_return') ?? [],
    );
    const purchaseReceiptIds = Array.from(
      sourceTypeToIds.get('warehouse_purchase_receipt') ?? [],
    );
    const supplierReturnIds = Array.from(
      sourceTypeToIds.get('warehouse_supplier_return') ?? [],
    );
    const branchReplenishmentIds = Array.from(
      sourceTypeToIds.get('warehouse_branch_replenishment') ?? [],
    );
    const manualIds = Array.from(sourceTypeToIds.get('warehouse_manual') ?? []);

    const quantityRows = await this.dataSource.query<MovementQuantityRow[]>(
      `SELECT
         sm.source_type AS "sourceType",
         sm.source_id AS "sourceId",
         sm.book_variant_id AS "bookVariantId",
         COALESCE(SUM(ABS(sm.quantity)), 0)::numeric(14,3)::text AS quantity
       FROM stock_movement sm
       WHERE sm."isActive" = true
         AND (
           (sm.source_type = 'sale' AND sm.source_id = ANY($1::int[]))
           OR (sm.source_type = 'sale_return' AND sm.source_id = ANY($2::int[]))
           OR (sm.source_type = 'purchase_receipt' AND sm.source_id = ANY($3::int[]))
           OR (sm.source_type = 'supplier_return' AND sm.source_id = ANY($4::int[]))
           OR (sm.source_type = 'branch_replenishment' AND sm.source_id = ANY($5::int[]))
           OR (sm.source_type = 'manual' AND sm.source_id = ANY($6::int[]))
         )
       GROUP BY sm.source_type, sm.source_id, sm.book_variant_id`,
      [
        saleIds,
        saleReturnIds,
        purchaseReceiptIds,
        supplierReturnIds,
        branchReplenishmentIds,
        manualIds,
      ],
    );

    const map = new Map<string, number>();
    for (const row of quantityRows) {
      const sourceType = this.normalizeMovementSourceType(
        String(row.sourceType ?? ''),
      );
      const sourceId = Number(row.sourceId);
      const bookVariantId = Number(row.bookVariantId);
      const quantity = Number(row.quantity ?? 0);
      if (!sourceType || !Number.isFinite(sourceId) || !Number.isFinite(bookVariantId)) continue;
      map.set(
        `${sourceType}|${sourceId}|${bookVariantId}`,
        Number.isFinite(quantity) ? quantity : 0,
      );
    }

    return map;
  }

  private normalizeMovementSourceType(rawType: string): string {
    switch (rawType) {
      case 'sale':
      case 'warehouse_sale':
        return 'warehouse_sale';
      case 'sale_return':
      case 'warehouse_sale_return':
        return 'warehouse_sale_return';
      case 'purchase_receipt':
      case 'warehouse_purchase_receipt':
        return 'warehouse_purchase_receipt';
      case 'supplier_return':
      case 'warehouse_supplier_return':
        return 'warehouse_supplier_return';
      case 'branch_replenishment':
      case 'warehouse_branch_replenishment':
        return 'warehouse_branch_replenishment';
      case 'manual':
      case 'warehouse_manual':
        return 'warehouse_manual';
      case 'inventory_document':
      case 'warehouse_inventory':
        return 'warehouse_inventory';
      default:
        return rawType;
    }
  }

  private buildLiveSummary(
    lines: InventoryDocumentLiveStateLineDto[],
  ): InventoryDocumentLiveStateSummaryDto {
    const snapshotQuantityTotal = lines.reduce(
      (sum, line) => sum + Number(line.snapshotQuantity ?? 0),
      0,
    );
    const deltaQuantityTotal = lines.reduce(
      (sum, line) => sum + Number(line.deltaQuantity ?? 0),
      0,
    );
    const liveSystemQuantityTotal = lines.reduce(
      (sum, line) => sum + Number(line.liveSystemQuantity ?? 0),
      0,
    );
    const countedQuantityTotal = lines.reduce(
      (sum, line) => sum + Number(line.countedQuantity ?? 0),
      0,
    );
    const differenceQuantityTotal = lines.reduce(
      (sum, line) => sum + Number(line.differenceQuantity ?? 0),
      0,
    );

    const differencePlusAmountValue = lines.reduce((sum, line) => {
      const amount = Number(line.differenceAmount ?? 0);
      return amount > 0 ? sum + amount : sum;
    }, 0);

    const differenceMinusAmountValue = lines.reduce((sum, line) => {
      const amount = Number(line.differenceAmount ?? 0);
      return amount < 0 ? sum + Math.abs(amount) : sum;
    }, 0);

    return {
      snapshotQuantityTotal: this.roundTo3(snapshotQuantityTotal),
      deltaQuantityTotal: this.roundTo3(deltaQuantityTotal),
      liveSystemQuantityTotal: this.roundTo3(liveSystemQuantityTotal),
      countedQuantityTotal: this.roundTo3(countedQuantityTotal),
      differenceQuantityTotal: this.roundTo3(differenceQuantityTotal),
      differencePlusAmount: differencePlusAmountValue.toFixed(2),
      differenceMinusAmount: differenceMinusAmountValue.toFixed(2),
    };
  }

  private normalizeLineInputs(
    rows: InventoryDocumentLineInputDto[],
  ): Array<{
    bookVariantId: number;
    countedQuantity: number;
    systemQuantity?: number;
  }> {
    const normalized = rows.map((input, index) => {
      const bookVariantId = Number(input.bookVariantId);
      const countedQuantity = Number(input.countedQuantity);
      const systemQuantityRaw = input.systemQuantity;
      const hasSystemQuantity =
        systemQuantityRaw !== undefined && systemQuantityRaw !== null;
      const systemQuantity = hasSystemQuantity
        ? Number(systemQuantityRaw)
        : undefined;

      if (!Number.isInteger(bookVariantId) || bookVariantId <= 0) {
        throw new BadRequestException(
          `bookVariantId noto'g'ri: satr #${index + 1}`,
        );
      }

      if (!Number.isInteger(countedQuantity) || countedQuantity < 0) {
        throw new BadRequestException(
          `countedQuantity noto'g'ri: satr #${index + 1}`,
        );
      }

      if (
        hasSystemQuantity &&
        (!Number.isInteger(systemQuantity) || Number(systemQuantity) < 0)
      ) {
        throw new BadRequestException(
          `systemQuantity noto'g'ri: satr #${index + 1}`,
        );
      }

      return { bookVariantId, countedQuantity, systemQuantity };
    });

    const seen = new Set<number>();
    for (const line of normalized) {
      if (seen.has(line.bookVariantId)) {
        throw new BadRequestException(
          `Bir mahsulot bir marta bo'lishi kerak: variant #${line.bookVariantId}`,
        );
      }
      seen.add(line.bookVariantId);
    }

    return normalized;
  }

  private async replaceLines(
    inventoryDocumentId: number,
    warehouseId: number,
    rows: InventoryDocumentLineInputDto[],
    actorId = 'system',
  ): Promise<void> {
    const normalized = this.normalizeLineInputs(rows);

    if (!normalized.length) {
      await this.deactivateExistingLines(inventoryDocumentId, actorId);
      return;
    }

    const existingActiveLines = await this.lineRepo.find({
      where: { inventoryDocumentId, isActive: true },
      order: { id: 'ASC' },
    });
    const existingLineByVariantId = new Map<number, InventoryDocumentLine>();
    for (const existing of existingActiveLines) {
      const variantId = Number(existing.bookVariantId);
      if (!Number.isInteger(variantId) || variantId <= 0) continue;
      if (!existingLineByVariantId.has(variantId)) {
        existingLineByVariantId.set(variantId, existing);
      }
    }

    const variantIds = normalized.map((item) => item.bookVariantId);
    const snapshot = await this.getVariantSnapshot(warehouseId, variantIds);
    const snapshotByVariant = new Map(
      snapshot.map((row) => [Number(row.bookVariantId), row]),
    );

    const lines: InventoryDocumentLine[] = [];
    for (const input of normalized) {
      const row = snapshotByVariant.get(input.bookVariantId);
      if (!row) {
        throw new BadRequestException(
          `Mahsulot topilmadi yoki faol emas: variant #${input.bookVariantId}`,
        );
      }

      const existingLine = existingLineByVariantId.get(input.bookVariantId);
      const systemQuantityFromSnapshot = Number(row.systemQuantity ?? 0);
      const systemQuantityFromInput = Number(input.systemQuantity);
      const systemQuantity = existingLine
        ? Number(existingLine.systemQuantity ?? systemQuantityFromSnapshot)
        : Number.isInteger(systemQuantityFromInput) && systemQuantityFromInput >= 0
          ? systemQuantityFromInput
        : systemQuantityFromSnapshot;
      const unitCostFromSnapshot = Number(row.unitCost ?? 0);
      const unitCost = existingLine
        ? Number(existingLine.unitCost ?? unitCostFromSnapshot)
        : unitCostFromSnapshot;
      const diff = input.countedQuantity - Number(systemQuantity ?? 0);

      lines.push(
        this.lineRepo.create({
          inventoryDocumentId,
          bookVariantId: input.bookVariantId,
          code: row.code,
          title: row.title,
          unit: row.unit ?? undefined,
          systemQuantity,
          countedQuantity: input.countedQuantity,
          differenceQuantity: diff,
          unitCost: unitCost.toFixed(2),
          differenceAmount: (diff * unitCost).toFixed(2),
        }),
      );
    }

    await this.deactivateExistingLines(inventoryDocumentId, actorId);
    await this.lineRepo.save(lines);
  }

  private async deactivateExistingLines(
    inventoryDocumentId: number,
    actorId: string,
  ): Promise<void> {
    await this.lineRepo.manager.query(
      `UPDATE inventory_document_line
       SET "isActive" = false,
           "deletedAt" = NOW(),
           "deletedBy" = $1,
           "updatedAt" = NOW(),
           "updatedBy" = $1
       WHERE inventory_document_id = $2
         AND "isActive" = true`,
      [actorId, inventoryDocumentId],
    );
  }

  private buildDocumentNumber(
    warehouseId: number,
    year: number,
    index: number,
  ): string {
    const serial = String(index).padStart(4, '0');
    return `WINV-${warehouseId}-${year}-${serial}`;
  }

  private resolveResponsibleName(user?: UserContext): string | undefined {
    if (!user) return undefined;
    const fullName = [user.name, user.surname].filter(Boolean).join(' ').trim();
    if (fullName) return fullName;
    return user.username?.trim() || undefined;
  }

  private roundTo3(value: number): number {
    return Math.round(value * 1000) / 1000;
  }
}
