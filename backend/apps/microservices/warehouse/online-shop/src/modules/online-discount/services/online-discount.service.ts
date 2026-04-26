import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { CreateOnlineDiscountDto } from '../dto/create-online-discount.dto';
import { ListOnlineDiscountDto } from '../dto/list-online-discount.dto';
import { ResolveOnlineDiscountDto } from '../dto/resolve-online-discount.dto';
import { UpdateOnlineDiscountDto } from '../dto/update-online-discount.dto';
import {
  OnlineDiscount,
  type OnlineDiscountType,
} from '../entities/online-discount.entity';
import { OnlineDiscountItem } from '../entities/online-discount-item.entity';

type OnlineDiscountWithItems = {
  entity: OnlineDiscount;
  bookVariantIds: number[];
};

type ActiveVariantRow = { id: string };

@Injectable()
export class OnlineDiscountService {
  constructor(
    @InjectRepository(OnlineDiscount)
    private readonly repo: Repository<OnlineDiscount>,
    @InjectRepository(OnlineDiscountItem)
    private readonly itemRepo: Repository<OnlineDiscountItem>,
  ) {}

  async findAll(query: ListOnlineDiscountDto): Promise<OnlineDiscountWithItems[]> {
    const qb = this.repo
      .createQueryBuilder('discount')
      .orderBy('discount.createdAt', 'DESC')
      .addOrderBy('discount.id', 'DESC');

    if (query.bookVariantId) {
      qb.innerJoin(
        OnlineDiscountItem,
        'item_filter',
        'item_filter.discountId = discount.id AND item_filter.bookVariantId = :bookVariantId',
        { bookVariantId: query.bookVariantId },
      );
    }

    if (query.currentlyActive) {
      this.applyActiveWindowCondition(qb, new Date());
    }

    const rows = await qb.getMany();
    return this.attachVariantIds(rows);
  }

  async findOne(id: number): Promise<OnlineDiscountWithItems> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException('Chegirma topilmadi');
    }

    const bookVariantIds = await this.getVariantIdsForDiscount(id);
    return { entity, bookVariantIds };
  }

  async create(dto: CreateOnlineDiscountDto): Promise<OnlineDiscountWithItems> {
    this.validateDiscountValue(dto.discountType, dto.discountValue);
    const { startsAt, endsAt } = this.normalizeCreateDateRange(dto);
    this.validateDateRange(startsAt, endsAt);

    const bookVariantIds = this.normalizeVariantIds(dto.bookVariantIds);
    await this.assertVariantsExist(bookVariantIds);

    const entity = await this.repo.save(
      this.repo.create({
        name: dto.name?.trim() || null,
        discountType: dto.discountType,
        discountValue: Number(dto.discountValue).toFixed(2),
        startsAt,
        endsAt,
        isActive: true,
      }),
    );

    await this.setDiscountItems(entity.id, bookVariantIds);
    return { entity, bookVariantIds };
  }

  async update(
    id: number,
    dto: UpdateOnlineDiscountDto,
  ): Promise<OnlineDiscountWithItems> {
    const existing = await this.findOne(id);
    const entity = existing.entity;

    const discountType = dto.discountType ?? entity.discountType;
    const discountValue =
      dto.discountValue !== undefined
        ? Number(dto.discountValue)
        : Number(entity.discountValue);
    this.validateDiscountValue(discountType, discountValue);

    const startsAt =
      dto.startsAt !== undefined
        ? dto.startsAt
          ? new Date(dto.startsAt)
          : null
        : entity.startsAt ?? null;
    const endsAt =
      dto.endsAt !== undefined
        ? dto.endsAt
          ? new Date(dto.endsAt)
          : null
        : entity.endsAt ?? null;
    this.validateDateRange(startsAt, endsAt);

    const nextBookVariantIds =
      dto.bookVariantIds !== undefined
        ? this.normalizeVariantIds(dto.bookVariantIds)
        : existing.bookVariantIds;
    await this.assertVariantsExist(nextBookVariantIds);

    if (dto.name !== undefined) entity.name = dto.name?.trim() || null;
    if (dto.discountType !== undefined) entity.discountType = dto.discountType;
    if (dto.discountValue !== undefined) {
      entity.discountValue = Number(dto.discountValue).toFixed(2);
    }
    if (dto.startsAt !== undefined) entity.startsAt = startsAt;
    if (dto.endsAt !== undefined) entity.endsAt = endsAt;
    const saved = await this.repo.save(entity);

    if (dto.bookVariantIds !== undefined) {
      await this.setDiscountItems(id, nextBookVariantIds);
    }

    return { entity: saved, bookVariantIds: nextBookVariantIds };
  }

  async remove(id: number): Promise<void> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException('Chegirma topilmadi');
    }
    await this.repo.delete(id);
  }

  async resolveActive(dto: ResolveOnlineDiscountDto): Promise<{
    discount: OnlineDiscountWithItems | null;
    originalPrice: number | null;
    finalPrice: number | null;
    discountAmount: number | null;
    discountPercent: number | null;
  }> {
    const discount = await this.findTopActiveDiscount(dto.bookVariantId, new Date());
    if (!discount) {
      return {
        discount: null,
        originalPrice: dto.basePrice ?? null,
        finalPrice: dto.basePrice ?? null,
        discountAmount: null,
        discountPercent: null,
      };
    }

    if (dto.basePrice === undefined) {
      return {
        discount,
        originalPrice: null,
        finalPrice: null,
        discountAmount: null,
        discountPercent: null,
      };
    }

    const originalPrice = Number(dto.basePrice);
    const calc = this.applyDiscount(
      originalPrice,
      discount.entity.discountType,
      Number(discount.entity.discountValue),
    );

    return {
      discount,
      originalPrice,
      finalPrice: calc.finalPrice,
      discountAmount: calc.discountAmount,
      discountPercent: calc.discountPercent,
    };
  }

  private async findTopActiveDiscount(
    bookVariantId: number,
    at: Date,
  ): Promise<OnlineDiscountWithItems | null> {
    const qb = this.repo
      .createQueryBuilder('discount')
      .innerJoin(
        OnlineDiscountItem,
        'item',
        'item.discountId = discount.id AND item.bookVariantId = :bookVariantId',
        { bookVariantId },
      )
      .orderBy('discount.createdAt', 'DESC')
      .addOrderBy('discount.id', 'DESC');

    this.applyActiveWindowCondition(qb, at);
    const entity = await qb.getOne();
    if (!entity) return null;
    const bookVariantIds = await this.getVariantIdsForDiscount(entity.id);
    return { entity, bookVariantIds };
  }

  private applyActiveWindowCondition(
    qb: SelectQueryBuilder<OnlineDiscount>,
    at: Date,
  ) {
    qb.andWhere('(discount.startsAt IS NULL OR discount.startsAt <= :at)', { at });
    qb.andWhere('(discount.endsAt IS NULL OR discount.endsAt >= :at)', { at });
  }

  private validateDateRange(startsAt: Date | null, endsAt: Date | null) {
    if (startsAt && Number.isNaN(startsAt.getTime())) {
      throw new BadRequestException("startsAt noto'g'ri formatda");
    }
    if (endsAt && Number.isNaN(endsAt.getTime())) {
      throw new BadRequestException("endsAt noto'g'ri formatda");
    }
    if (startsAt && endsAt && startsAt > endsAt) {
      throw new BadRequestException('Chegirma boshlanish va tugash vaqti noto‘g‘ri');
    }
  }

  private normalizeCreateDateRange(dto: CreateOnlineDiscountDto): {
    startsAt: Date | null;
    endsAt: Date | null;
  } {
    const rawStartsAt = dto.startsAt ? new Date(dto.startsAt) : null;
    const rawEndsAt = dto.endsAt ? new Date(dto.endsAt) : null;

    if (!rawStartsAt && !rawEndsAt) {
      return { startsAt: new Date(), endsAt: null };
    }

    if (!rawStartsAt && rawEndsAt) {
      return { startsAt: new Date(rawEndsAt), endsAt: rawEndsAt };
    }

    return { startsAt: rawStartsAt, endsAt: rawEndsAt };
  }

  private validateDiscountValue(type: OnlineDiscountType, value: number) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new BadRequestException("Chegirma qiymati 0 dan katta bo'lishi kerak");
    }
    if (type === 'percent' && value > 100) {
      throw new BadRequestException('Foizli chegirma 100 dan katta bo‘lishi mumkin emas');
    }
  }

  private async attachVariantIds(
    rows: OnlineDiscount[],
  ): Promise<OnlineDiscountWithItems[]> {
    if (rows.length === 0) return [];
    const ids = rows.map((row) => row.id);
    const map = await this.getVariantIdsMap(ids);
    return rows.map((entity) => ({
      entity,
      bookVariantIds: map.get(entity.id) ?? [],
    }));
  }

  private async getVariantIdsForDiscount(discountId: number): Promise<number[]> {
    const rows = await this.itemRepo.find({
      where: { discountId },
      order: { id: 'ASC' },
    });
    return rows
      .map((row) => Number(row.bookVariantId))
      .filter((value) => Number.isInteger(value) && value > 0);
  }

  private async getVariantIdsMap(
    discountIds: number[],
  ): Promise<Map<number, number[]>> {
    const normalizedDiscountIds = [...new Set(discountIds)]
      .map((value) => Number(value))
      .filter((value) => Number.isInteger(value) && value > 0);

    if (normalizedDiscountIds.length === 0) {
      return new Map();
    }

    const rows = await this.itemRepo
      .createQueryBuilder('item')
      .select('item.discountId', 'discountId')
      .addSelect('item.bookVariantId', 'bookVariantId')
      .where('item.discountId IN (:...discountIds)', {
        discountIds: normalizedDiscountIds,
      })
      .orderBy('item.id', 'ASC')
      .getRawMany<{ discountId: string; bookVariantId: string }>();

    const map = new Map<number, number[]>();
    for (const row of rows) {
      const discountId = Number(row.discountId);
      const variantId = Number(row.bookVariantId);
      if (!Number.isInteger(discountId) || discountId <= 0) continue;
      if (!Number.isInteger(variantId) || variantId <= 0) continue;
      const list = map.get(discountId) ?? [];
      list.push(variantId);
      map.set(discountId, list);
    }

    return map;
  }

  private normalizeVariantIds(ids: number[]): number[] {
    const normalized = [...new Set((ids ?? [])
      .map((value) => Number(value))
      .filter((value) => Number.isInteger(value) && value > 0))];

    if (normalized.length === 0) {
      throw new BadRequestException("Kamida bitta mahsulot tanlanishi kerak");
    }

    return normalized;
  }

  private async assertVariantsExist(variantIds: number[]): Promise<void> {
    const rows = (await this.repo.manager.query(
      `
      SELECT bv.id::text AS id
      FROM book_variant bv
      INNER JOIN book b
        ON b.id = bv.book_id
       AND b."isActive" = true
      WHERE bv."isActive" = true
        AND bv.id = ANY($1::int[])
      `,
      [variantIds],
    ));

    const foundIds = new Set(rows.map((row) => Number(row.id)));
    const missingIds = variantIds.filter((id) => !foundIds.has(id));
    if (missingIds.length > 0) {
      throw new BadRequestException(
        `Quyidagi bookVariant topilmadi yoki faol emas: ${missingIds.join(', ')}`,
      );
    }
  }

  private async setDiscountItems(
    discountId: number,
    bookVariantIds: number[],
  ): Promise<void> {
    await this.itemRepo.delete({ discountId });

    const rows = bookVariantIds.map((bookVariantId) =>
      this.itemRepo.create({ discountId, bookVariantId }),
    );
    if (rows.length > 0) {
      await this.itemRepo.save(rows);
    }
  }

  private applyDiscount(
    originalPrice: number,
    discountType: OnlineDiscountType,
    discountValue: number,
  ) {
    const original = Math.max(0, Number(originalPrice) || 0);

    if (discountType === 'fixed_price') {
      const finalPrice = Math.max(0, Number(discountValue) || 0);
      const discountAmount = Math.max(0, original - finalPrice);
      const discountPercent =
        original > 0 ? Number(((discountAmount / original) * 100).toFixed(2)) : 0;
      return { finalPrice, discountAmount, discountPercent };
    }

    if (discountType === 'fixed_amount') {
      const discountAmount = Math.max(0, Number(discountValue) || 0);
      const finalPrice = Math.max(0, original - discountAmount);
      const finalDiscountAmount = original - finalPrice;
      const discountPercent =
        original > 0
          ? Number(((finalDiscountAmount / original) * 100).toFixed(2))
          : 0;
      return { finalPrice, discountAmount: finalDiscountAmount, discountPercent };
    }

    const percent = Math.max(0, Math.min(100, Number(discountValue) || 0));
    const discountAmount = Number(((original * percent) / 100).toFixed(2));
    const finalPrice = Math.max(0, Number((original - discountAmount).toFixed(2)));
    const finalDiscountAmount = Number((original - finalPrice).toFixed(2));
    const discountPercent =
      original > 0
        ? Number(((finalDiscountAmount / original) * 100).toFixed(2))
        : 0;

    return { finalPrice, discountAmount: finalDiscountAmount, discountPercent };
  }
}
