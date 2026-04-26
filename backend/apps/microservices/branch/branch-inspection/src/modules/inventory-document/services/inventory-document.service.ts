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
    actorBranchId: number,
  ): Promise<InventoryDocumentListResponseDto> {
    if (query.branchId && Number(query.branchId) !== actorBranchId) {
      throw new BadRequestException('Faqat o\'z fillialingiz hujjatlarini ko\'ra olasiz');
    }

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const offset = (page - 1) * limit;

    const conditions: string[] = ['d."isActive" = true'];
    const params: Array<string | number> = [];

    params.push(actorBranchId);
    conditions.push(`d.branch_id = $${params.length}`);

    if (query.status) {
      params.push(query.status);
      conditions.push(`d.status = $${params.length}`);
    }

    const where = conditions.join(' AND ');

    type CountRow = { total: string };
    const [{ total }] = await this.repo.manager.query<CountRow[]>(
      `SELECT COUNT(*)::text AS total
       FROM branch_inventory_document d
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
         d.branch_id AS "branchId",
         d.counted_at AS "countedAt",
         d."createdAt",
         COALESCE(agg.line_count, 0) AS "lineCount",
         COALESCE(agg.diff_qty, 0) AS "differenceQuantityTotal",
         COALESCE(agg.diff_amount, '0') AS "differenceAmountTotal"
       FROM branch_inventory_document d
       LEFT JOIN LATERAL (
         SELECT
           COUNT(*)::integer AS line_count,
           COALESCE(SUM(l.difference_quantity), 0)::integer AS diff_qty,
           COALESCE(SUM(l.difference_amount), 0)::numeric(14,2)::text AS diff_amount
         FROM branch_inventory_document_line l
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

  async findOne(id: number, actorBranchId: number): Promise<InventoryDocument> {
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

  async create(
    dto: CreateInventoryDocumentDto,
    user: UserContext | undefined,
    actorBranchId: number,
  ): Promise<InventoryDocument> {
    if (dto.branchId && Number(dto.branchId) !== actorBranchId) {
      throw new BadRequestException('Faqat o\'z fillialingiz uchun hujjat ocha olasiz');
    }

    await this.ensureActiveBranch(actorBranchId);

    const existingInProgress = await this.repo.findOne({
      where: {
        isActive: true,
        branchId: actorBranchId,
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
      .where('EXTRACT(YEAR FROM d.countedAt) = :year', { year })
      .andWhere('d.branchId = :branchId', { branchId: actorBranchId })
      .getCount();

    const documentNumber = this.buildDocumentNumber(actorBranchId, year, countThisYear + 1);
    const now = new Date();

    const doc = this.repo.create({
      documentNumber,
      status: 'in_progress',
      branchId: actorBranchId,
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
        saved.branchId,
        dto.lines,
        String(user?.id ?? 'system'),
      );
    }

    return this.findOne(saved.id, actorBranchId);
  }

  async update(
    id: number,
    dto: UpdateInventoryDocumentDto,
    actorBranchId: number,
  ): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({
      where: { id, isActive: true, branchId: actorBranchId },
    });
    if (!doc) {
      throw new NotFoundException('Fillial inventarizatsiya hujjati topilmadi');
    }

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
      await this.replaceLines(id, doc.branchId, dto.lines, 'system');
    }

    return this.findOne(id, actorBranchId);
  }

  async start(
    id: number,
    _userId: string,
    actorBranchId: number,
  ): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({
      where: { id, isActive: true, branchId: actorBranchId },
    });

    if (!doc) {
      throw new NotFoundException('Fillial inventarizatsiya hujjati topilmadi');
    }

    if (doc.status === 'in_progress') {
      return this.findOne(id, actorBranchId);
    }

    throw new BadRequestException(
      "Faqat 'in_progress' holatdagi inventarizatsiya mavjud",
    );
  }

  async cancel(
    id: number,
    userId: string,
    actorBranchId: number,
  ): Promise<InventoryDocument> {
    const doc = await this.repo.findOne({
      where: { id, isActive: true, branchId: actorBranchId },
    });

    if (!doc) {
      throw new NotFoundException('Fillial inventarizatsiya hujjati topilmadi');
    }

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
        `UPDATE branch_inventory_document
         SET status = 'cancelled',
             "updatedAt" = NOW(),
             "updatedBy" = $1
         WHERE id = $2
           AND branch_id = $3`,
        [userId, id, actorBranchId],
      );

      await qr.manager.query(
        `DELETE FROM branch_inventory_document_delta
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

    return this.findOne(id, actorBranchId);
  }

  async getLiveState(
    id: number,
    actorBranchId: number,
  ): Promise<InventoryDocumentLiveStateResponseDto> {
    const doc = await this.findOne(id, actorBranchId);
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
      branchId: Number(doc.branchId ?? actorBranchId),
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
    actorBranchId: number,
  ): Promise<InventoryDocumentMovementsResponseDto> {
    const doc = await this.findOne(id, actorBranchId);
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
       FROM branch_inventory_document_delta d
       LEFT JOIN branch_inventory_document_line l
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
           im.id AS id,
           l.id AS "inventoryDocumentLineId",
           im.book_variant_id AS "bookVariantId",
           COALESCE(NULLIF(l.sku, ''), '') AS code,
           COALESCE(NULLIF(l.title, ''), '') AS title,
           (
             CASE
               WHEN im.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN im.quantity
               ELSE (-1 * im.quantity)
             END
           )::numeric(14,3)::text AS "deltaQuantity",
           CASE
             WHEN im.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT') THEN 'IN'
             ELSE 'OUT'
           END AS "movementDirection",
           CASE im.source_type
             WHEN 'sale' THEN 'branch_sale'
             WHEN 'sale_return' THEN 'branch_sale_return'
             WHEN 'branch_replenishment' THEN 'branch_replenishment'
             WHEN 'manual' THEN 'branch_manual'
             ELSE 'branch_inventory'
           END AS "movementSourceType",
           im.source_id AS "movementSourceId",
           COALESCE(im.moved_at, im."createdAt", NOW()) AS "movedAt",
           CONCAT('fallback from inventory_movement#', im.id::text) AS note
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
           AND COALESCE(im.moved_at, im."createdAt", NOW()) >= $3::timestamptz
           AND COALESCE(im.moved_at, im."createdAt", NOW()) <= $4::timestamptz
           AND (
             (im.source_type = 'sale' AND bsd.id IS NOT NULL)
             OR (im.source_type = 'sale_return' AND bsrd.id IS NOT NULL)
             OR (im.source_type = 'branch_replenishment' AND brr.id IS NOT NULL)
             OR im.source_type = 'manual'
           )
         ORDER BY COALESCE(im.moved_at, im."createdAt", NOW()) DESC, im.id DESC`,
        [id, actorBranchId, startedAtIso, endedAtIso],
      );
    }

    const sourceQuantityMap = await this.getSourceQuantities(rows);

    const movements: InventoryDocumentMovementItemDto[] = rows.map((row) => {
      const deltaQuantity = this.roundTo3(Number(row.deltaQuantity ?? 0));
      const sourceType = row.movementSourceType ?? '';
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

  private async getSourceQuantities(rows: MovementRow[]): Promise<Map<string, number>> {
    const saleIds = new Set<number>();
    const saleReturnIds = new Set<number>();
    const replenishmentIds = new Set<number>();
    const manualIds = new Set<number>();

    for (const row of rows) {
      const sourceId =
        row.movementSourceId == null ? null : Number(row.movementSourceId);
      if (!sourceId || !Number.isFinite(sourceId)) continue;

      switch (row.movementSourceType) {
        case 'branch_sale':
          saleIds.add(sourceId);
          break;
        case 'branch_sale_return':
          saleReturnIds.add(sourceId);
          break;
        case 'branch_replenishment':
          replenishmentIds.add(sourceId);
          break;
        case 'branch_manual':
          manualIds.add(sourceId);
          break;
        default:
          break;
      }
    }

    if (
      saleIds.size === 0 &&
      saleReturnIds.size === 0 &&
      replenishmentIds.size === 0 &&
      manualIds.size === 0
    ) {
      return new Map<string, number>();
    }

    const quantityRows = await this.dataSource.query<MovementQuantityRow[]>(
      `SELECT
         im.source_type AS "sourceType",
         im.source_id AS "sourceId",
         im.book_variant_id AS "bookVariantId",
         COALESCE(SUM(ABS(im.quantity)), 0)::numeric(14,3)::text AS quantity
       FROM inventory_movement im
       WHERE im."isActive" = true
         AND (
           (im.source_type = 'sale' AND im.source_id = ANY($1::int[]))
           OR (im.source_type = 'sale_return' AND im.source_id = ANY($2::int[]))
           OR (im.source_type = 'branch_replenishment' AND im.source_id = ANY($3::int[]))
           OR (im.source_type = 'manual' AND im.source_id = ANY($4::int[]))
         )
       GROUP BY im.source_type, im.source_id, im.book_variant_id`,
      [
        Array.from(saleIds),
        Array.from(saleReturnIds),
        Array.from(replenishmentIds),
        Array.from(manualIds),
      ],
    );

    const map = new Map<string, number>();
    for (const row of quantityRows) {
      let movementSourceType = '';
      if (row.sourceType === 'sale') movementSourceType = 'branch_sale';
      if (row.sourceType === 'sale_return')
        movementSourceType = 'branch_sale_return';
      if (row.sourceType === 'branch_replenishment')
        movementSourceType = 'branch_replenishment';
      if (row.sourceType === 'manual') movementSourceType = 'branch_manual';
      if (!movementSourceType) continue;

      const sourceId = Number(row.sourceId);
      const bookVariantId = Number(row.bookVariantId);
      const quantity = Number(row.quantity ?? 0);
      map.set(
        `${movementSourceType}|${sourceId}|${bookVariantId}`,
        Number.isFinite(quantity) ? quantity : 0,
      );
    }

    return map;
  }

  async getVariantSnapshot(
    branchId: number,
    variantIds: number[],
  ): Promise<VariantSnapshotRow[]> {
    if (!variantIds.length) return [];

    return this.dataSource.query<VariantSnapshotRow[]>(
      `SELECT
         bv.id AS "bookVariantId",
         bv.code,
         COALESCE(NULLIF(b.product_name, ''), b.title) AS title,
         COALESCE(NULLIF(b.unit::text, ''), 'dona') AS unit,
         COALESCE(SUM(COALESCE(bi.on_hand_quantity, 0)), 0)::integer AS "systemQuantity",
         (
           CASE
             WHEN COALESCE(SUM(COALESCE(bi.on_hand_quantity, 0)), 0) > 0
               THEN (
                 SUM(COALESCE(bi.on_hand_quantity, 0) * COALESCE(bi.warehouse_purchase_price, 0))
                 / NULLIF(SUM(COALESCE(bi.on_hand_quantity, 0)), 0)
               )
             ELSE COALESCE(MAX(COALESCE(bi.warehouse_purchase_price, 0)), 0)
           END
         )::numeric(12,2)::text AS "unitCost"
       FROM branch_inventory bi
       INNER JOIN book_variant bv
         ON bv.id = bi.book_variant_id
        AND bv."isActive" = true
       INNER JOIN book b
         ON b.id = bv.book_id
        AND b."isActive" = true
       WHERE bi.branch_id = $1
         AND bi."isActive" = true
         AND bi.book_variant_id = ANY($2::int[])
       GROUP BY
         bv.id,
         bv.code,
         COALESCE(NULLIF(b.product_name, ''), b.title),
         COALESCE(NULLIF(b.unit::text, ''), 'dona')
       ORDER BY title ASC, bv.id ASC`,
      [branchId, variantIds],
    );
  }

  private async getActiveDeltaTotalsByVariant(
    inventoryDocumentId: number,
  ): Promise<Map<number, number>> {
    const rows = await this.deltaRepo.manager.query<LineDeltaTotalRow[]>(
      `SELECT
         d.book_variant_id AS "bookVariantId",
         COALESCE(SUM(d.delta_quantity), 0)::numeric(14,3)::text AS "deltaQuantity"
       FROM branch_inventory_document_delta d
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
    branchId: number,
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
    const snapshot = await this.getVariantSnapshot(branchId, variantIds);
    const snapshotByVariant = new Map(
      snapshot.map((row) => [Number(row.bookVariantId), row]),
    );

    const lines: InventoryDocumentLine[] = [];
    for (const input of normalized) {
      const row = snapshotByVariant.get(input.bookVariantId);
      if (!row) {
        throw new BadRequestException(
          `Mahsulot fillial inventarida topilmadi: variant #${input.bookVariantId}`,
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
      const diff = input.countedQuantity - systemQuantity;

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
      `UPDATE branch_inventory_document_line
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

  private buildDocumentNumber(branchId: number, year: number, index: number): string {
    const serial = String(index).padStart(4, '0');
    return `BINV-${branchId}-${year}-${serial}`;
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

  private async ensureActiveBranch(branchId: number): Promise<void> {
    const rows = await this.dataSource.query<Array<{ id: number }>>(
      `SELECT id
       FROM branch
       WHERE id = $1
         AND "isActive" = true
       LIMIT 1`,
      [branchId],
    );

    if (rows.length === 0) {
      throw new NotFoundException('Fillial topilmadi yoki faol emas');
    }
  }
}
