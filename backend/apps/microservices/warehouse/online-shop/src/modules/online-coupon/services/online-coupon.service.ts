import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Brackets,
  EntityManager,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';
import { CreateOnlineCouponDto } from '../dto/create-online-coupon.dto';
import { ListOnlineCouponDto } from '../dto/list-online-coupon.dto';
import { ResolveOnlineCouponDto } from '../dto/resolve-online-coupon.dto';
import { UpdateOnlineCouponDto } from '../dto/update-online-coupon.dto';
import {
  OnlineCoupon,
  type OnlineCouponDiscountType,
} from '../entities/online-coupon.entity';
import { OnlineCouponUsage } from '../entities/online-coupon-usage.entity';

export type ResolveCouponCheckoutInput = {
  code?: string | null;
  subtotal: number;
  deliveryFee?: number;
  clientId?: number | null;
  phone?: string | null;
  email?: string | null;
};

export type ResolveCouponCheckoutResult = {
  valid: boolean;
  reason: string | null;
  coupon: OnlineCoupon | null;
  subtotal: number;
  deliveryFee: number;
  totalBeforeCoupon: number;
  discountAmount: number;
  finalTotal: number;
};

export type RecordCouponUsageInput = {
  couponId: number;
  orderId: number;
  clientId?: number | null;
  phone?: string | null;
  email?: string | null;
  codeSnapshot: string;
  discountAmount: number;
  subtotal: number;
  finalTotal: number;
};

@Injectable()
export class OnlineCouponService {
  constructor(
    @InjectRepository(OnlineCoupon)
    private readonly couponRepo: Repository<OnlineCoupon>,
    @InjectRepository(OnlineCouponUsage)
    private readonly usageRepo: Repository<OnlineCouponUsage>,
  ) {}

  async findAll(query: ListOnlineCouponDto): Promise<OnlineCoupon[]> {
    const qb = this.couponRepo
      .createQueryBuilder('coupon')
      .orderBy('coupon.createdAt', 'DESC')
      .addOrderBy('coupon.id', 'DESC');

    if (query.code?.trim()) {
      qb.andWhere('coupon.normalizedCode LIKE :code', {
        code: `%${this.normalizeCode(query.code)}%`,
      });
    }

    if (query.currentlyActive) {
      this.applyActiveWindowCondition(qb, new Date());
    }

    return qb.getMany();
  }

  async findOne(id: number): Promise<OnlineCoupon> {
    const entity = await this.couponRepo.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException('Kupon topilmadi');
    }
    return entity;
  }

  async create(dto: CreateOnlineCouponDto): Promise<OnlineCoupon> {
    const code = dto.code?.trim();
    if (!code) {
      throw new BadRequestException('Kupon kodi bo‘sh bo‘lishi mumkin emas');
    }

    const normalizedCode = this.normalizeCode(code);
    await this.ensureUniqueCode(normalizedCode);

    this.validateDiscountConfig(
      dto.discountType,
      Number(dto.discountValue),
      dto.maxDiscountAmount,
    );
    const startsAt = this.parseNullableDate(dto.startsAt, 'startsAt') ?? null;
    const endsAt = this.parseNullableDate(dto.endsAt, 'endsAt') ?? null;
    this.validateDateRange(startsAt, endsAt);

    const entity = this.couponRepo.create({
      code,
      normalizedCode,
      name: dto.name?.trim() || null,
      discountType: dto.discountType,
      discountValue: this.toMoneyString(Number(dto.discountValue)),
      maxDiscountAmount:
        dto.maxDiscountAmount === undefined || dto.maxDiscountAmount === null
          ? null
          : this.toMoneyString(Number(dto.maxDiscountAmount)),
      minOrderAmount:
        dto.minOrderAmount === undefined || dto.minOrderAmount === null
          ? null
          : this.toMoneyString(Number(dto.minOrderAmount)),
      usageLimit: dto.usageLimit ?? null,
      perClientLimit: dto.perClientLimit ?? null,
      startsAt,
      endsAt,
      isActive: dto.isActive ?? true,
      deletedAt: dto.isActive === false ? new Date() : undefined,
    });

    return this.couponRepo.save(entity);
  }

  async update(id: number, dto: UpdateOnlineCouponDto): Promise<OnlineCoupon> {
    const entity = await this.findOne(id);

    const code =
      dto.code !== undefined ? dto.code?.trim() || '' : entity.code.trim();
    if (!code) {
      throw new BadRequestException('Kupon kodi bo‘sh bo‘lishi mumkin emas');
    }

    const normalizedCode = this.normalizeCode(code);
    if (normalizedCode !== entity.normalizedCode) {
      await this.ensureUniqueCode(normalizedCode, id);
    }

    const discountType = dto.discountType ?? entity.discountType;
    const discountValue =
      dto.discountValue !== undefined
        ? Number(dto.discountValue)
        : Number(entity.discountValue);
    const maxDiscountAmount =
      dto.maxDiscountAmount !== undefined
        ? dto.maxDiscountAmount
        : entity.maxDiscountAmount !== null && entity.maxDiscountAmount !== undefined
          ? Number(entity.maxDiscountAmount)
          : undefined;

    this.validateDiscountConfig(discountType, discountValue, maxDiscountAmount);

    const startsAt =
      dto.startsAt !== undefined
        ? (this.parseNullableDate(dto.startsAt, 'startsAt') ?? null)
        : entity.startsAt ?? null;
    const endsAt =
      dto.endsAt !== undefined
        ? (this.parseNullableDate(dto.endsAt, 'endsAt') ?? null)
        : entity.endsAt ?? null;
    this.validateDateRange(startsAt, endsAt);

    if (dto.code !== undefined) {
      entity.code = code;
      entity.normalizedCode = normalizedCode;
    }
    if (dto.name !== undefined) entity.name = dto.name?.trim() || null;
    if (dto.discountType !== undefined) entity.discountType = dto.discountType;
    if (dto.discountValue !== undefined) {
      entity.discountValue = this.toMoneyString(Number(dto.discountValue));
    }
    if (dto.maxDiscountAmount !== undefined) {
      entity.maxDiscountAmount =
        dto.maxDiscountAmount === null
          ? null
          : this.toMoneyString(Number(dto.maxDiscountAmount));
    }
    if (dto.minOrderAmount !== undefined) {
      entity.minOrderAmount =
        dto.minOrderAmount === null
          ? null
          : this.toMoneyString(Number(dto.minOrderAmount));
    }
    if (dto.usageLimit !== undefined) {
      entity.usageLimit = dto.usageLimit === null ? null : dto.usageLimit;
    }
    if (dto.perClientLimit !== undefined) {
      entity.perClientLimit =
        dto.perClientLimit === null ? null : dto.perClientLimit;
    }
    if (dto.startsAt !== undefined) entity.startsAt = startsAt;
    if (dto.endsAt !== undefined) entity.endsAt = endsAt;
    return this.couponRepo.save(entity);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);

    const usageCount = await this.usageRepo.count({ where: { couponId: id } });
    if (usageCount > 0) {
      throw new BadRequestException(
        'Ishlatilgan kuponni o‘chirib bo‘lmaydi. Nofaol qiling.',
      );
    }

    await this.couponRepo.delete(id);
  }

  async resolvePublic(
    query: ResolveOnlineCouponDto,
  ): Promise<ResolveCouponCheckoutResult> {
    return this.resolveForCheckout(query);
  }

  async resolveForCheckout(
    input: ResolveCouponCheckoutInput,
  ): Promise<ResolveCouponCheckoutResult> {
    const subtotal = this.roundMoney(Number(input.subtotal) || 0);
    const deliveryFee = this.roundMoney(Number(input.deliveryFee ?? 0));
    const totalBeforeCoupon = this.roundMoney(subtotal + deliveryFee);

    if (subtotal <= 0) {
      return {
        valid: false,
        reason: 'Buyurtma summasi noto‘g‘ri',
        coupon: null,
        subtotal,
        deliveryFee,
        totalBeforeCoupon,
        discountAmount: 0,
        finalTotal: totalBeforeCoupon,
      };
    }

    const rawCode = input.code?.trim();
    if (!rawCode) {
      return {
        valid: true,
        reason: null,
        coupon: null,
        subtotal,
        deliveryFee,
        totalBeforeCoupon,
        discountAmount: 0,
        finalTotal: totalBeforeCoupon,
      };
    }

    const normalizedCode = this.normalizeCode(rawCode);
    const coupon = await this.couponRepo.findOne({ where: { normalizedCode } });

    if (!coupon) {
      return {
        valid: false,
        reason: 'Kupon topilmadi yoki nofaol',
        coupon: null,
        subtotal,
        deliveryFee,
        totalBeforeCoupon,
        discountAmount: 0,
        finalTotal: totalBeforeCoupon,
      };
    }

    const now = new Date();
    if (coupon.startsAt && coupon.startsAt > now) {
      return {
        valid: false,
        reason: 'Kupon hali faollashtirilmagan',
        coupon,
        subtotal,
        deliveryFee,
        totalBeforeCoupon,
        discountAmount: 0,
        finalTotal: totalBeforeCoupon,
      };
    }
    if (coupon.endsAt && coupon.endsAt < now) {
      return {
        valid: false,
        reason: 'Kupon muddati tugagan',
        coupon,
        subtotal,
        deliveryFee,
        totalBeforeCoupon,
        discountAmount: 0,
        finalTotal: totalBeforeCoupon,
      };
    }

    const minOrderAmount = Number(coupon.minOrderAmount ?? 0);
    if (minOrderAmount > 0 && subtotal < minOrderAmount) {
      return {
        valid: false,
        reason: `Minimal buyurtma summasi: ${minOrderAmount}`,
        coupon,
        subtotal,
        deliveryFee,
        totalBeforeCoupon,
        discountAmount: 0,
        finalTotal: totalBeforeCoupon,
      };
    }

    if (coupon.usageLimit !== null && coupon.usageLimit !== undefined) {
      const totalApplied = await this.countAppliedUsages(coupon.id);
      if (totalApplied >= coupon.usageLimit) {
        return {
          valid: false,
          reason: 'Kupon foydalanish limiti tugagan',
          coupon,
          subtotal,
          deliveryFee,
          totalBeforeCoupon,
          discountAmount: 0,
          finalTotal: totalBeforeCoupon,
        };
      }
    }

    if (coupon.perClientLimit !== null && coupon.perClientLimit !== undefined) {
      const identity = this.resolveUsageIdentity({
        clientId: input.clientId,
        phone: input.phone,
        email: input.email,
      });

      if (!identity.hasAnyIdentity) {
        return {
          valid: false,
          reason: 'Bu kupon uchun clientId yoki phone/email kerak',
          coupon,
          subtotal,
          deliveryFee,
          totalBeforeCoupon,
          discountAmount: 0,
          finalTotal: totalBeforeCoupon,
        };
      }

      const clientApplied = await this.countAppliedUsagesByIdentity(
        coupon.id,
        identity,
      );
      if (clientApplied >= coupon.perClientLimit) {
        return {
          valid: false,
          reason: 'Mijoz uchun kupon limiti tugagan',
          coupon,
          subtotal,
          deliveryFee,
          totalBeforeCoupon,
          discountAmount: 0,
          finalTotal: totalBeforeCoupon,
        };
      }
    }

    const discountAmount = this.calculateDiscountAmount(coupon, subtotal);
    const finalTotal = this.roundMoney(totalBeforeCoupon - discountAmount);

    return {
      valid: true,
      reason: null,
      coupon,
      subtotal,
      deliveryFee,
      totalBeforeCoupon,
      discountAmount,
      finalTotal,
    };
  }

  async recordAppliedUsageInTx(
    manager: EntityManager,
    input: RecordCouponUsageInput,
  ): Promise<void> {
    const usageRepo = manager.getRepository(OnlineCouponUsage);

    const usage = usageRepo.create({
      couponId: input.couponId,
      orderId: input.orderId,
      clientId: input.clientId ?? null,
      customerPhone: this.normalizePhone(input.phone),
      customerEmail: this.normalizeEmail(input.email),
      codeSnapshot: this.normalizeCode(input.codeSnapshot),
      discountAmount: this.toMoneyString(input.discountAmount),
      subtotalSnapshot: this.toMoneyString(input.subtotal),
      totalSnapshot: this.toMoneyString(input.finalTotal),
      status: 'applied',
    });

    await usageRepo.save(usage);
  }

  async releaseUsageByOrderId(
    orderId: number,
    reason = 'order_cancelled',
  ): Promise<void> {
    await this.usageRepo
      .createQueryBuilder()
      .update(OnlineCouponUsage)
      .set({
        status: 'released',
        releasedAt: new Date(),
        releasedReason: reason,
      })
      .where('"order_id" = :orderId', { orderId })
      .andWhere('status = :status', { status: 'applied' })
      .andWhere('"isActive" = true')
      .execute();
  }

  private async ensureUniqueCode(
    normalizedCode: string,
    excludeId?: number,
  ): Promise<void> {
    const qb = this.couponRepo
      .createQueryBuilder('coupon')
      .where('coupon.normalizedCode = :normalizedCode', { normalizedCode });

    if (excludeId !== undefined) {
      qb.andWhere('coupon.id != :excludeId', { excludeId });
    }

    const existing = await qb.getOne();
    if (existing) {
      throw new BadRequestException('Bu kupon kodi allaqachon mavjud');
    }
  }

  private applyActiveWindowCondition(
    qb: SelectQueryBuilder<OnlineCoupon>,
    at: Date,
  ) {
    qb.andWhere('(coupon.startsAt IS NULL OR coupon.startsAt <= :at)', { at });
    qb.andWhere('(coupon.endsAt IS NULL OR coupon.endsAt >= :at)', { at });
  }

  private validateDiscountConfig(
    type: OnlineCouponDiscountType,
    value: number,
    maxDiscountAmount?: number | null,
  ) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new BadRequestException('Kupon qiymati 0 dan katta bo‘lishi kerak');
    }
    if (type === 'percent' && value > 100) {
      throw new BadRequestException('Foizli kupon 100 dan katta bo‘lishi mumkin emas');
    }
    if (
      maxDiscountAmount !== undefined &&
      maxDiscountAmount !== null &&
      (!Number.isFinite(maxDiscountAmount) || maxDiscountAmount <= 0)
    ) {
      throw new BadRequestException(
        'Max chegirma summasi 0 dan katta bo‘lishi kerak',
      );
    }
  }

  private validateDateRange(startsAt: Date | null, endsAt: Date | null) {
    if (startsAt && Number.isNaN(startsAt.getTime())) {
      throw new BadRequestException("startsAt noto'g'ri formatda");
    }
    if (endsAt && Number.isNaN(endsAt.getTime())) {
      throw new BadRequestException("endsAt noto'g'ri formatda");
    }
    if (startsAt && endsAt && startsAt > endsAt) {
      throw new BadRequestException('Kupon boshlanish va tugash vaqti noto‘g‘ri');
    }
  }

  private parseNullableDate(
    value: string | null | undefined,
    fieldName: string,
  ): Date | null | undefined {
    if (value === undefined) return undefined;
    if (value === null) return null;

    const trimmed = value.trim();
    if (!trimmed) return null;

    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) {
      throw new BadRequestException(`${fieldName} noto'g'ri formatda`);
    }
    return parsed;
  }

  private calculateDiscountAmount(coupon: OnlineCoupon, subtotal: number): number {
    const discountValue = Number(coupon.discountValue ?? 0);
    const maxDiscountAmount =
      coupon.maxDiscountAmount === null || coupon.maxDiscountAmount === undefined
        ? null
        : Number(coupon.maxDiscountAmount);

    if (coupon.discountType === 'fixed_amount') {
      return this.roundMoney(Math.min(subtotal, Math.max(0, discountValue)));
    }

    const percent = Math.max(0, Math.min(100, discountValue));
    let discountAmount = this.roundMoney((subtotal * percent) / 100);

    if (maxDiscountAmount !== null && Number.isFinite(maxDiscountAmount)) {
      discountAmount = Math.min(discountAmount, this.roundMoney(maxDiscountAmount));
    }

    return this.roundMoney(Math.min(subtotal, Math.max(0, discountAmount)));
  }

  private async countAppliedUsages(couponId: number): Promise<number> {
    return this.usageRepo
      .createQueryBuilder('usage')
      .where('usage.couponId = :couponId', { couponId })
      .andWhere('usage.status = :status', { status: 'applied' })
      .andWhere('usage.isActive = :isActive', { isActive: true })
      .getCount();
  }

  private async countAppliedUsagesByIdentity(
    couponId: number,
    identity: {
      clientId: number | null;
      phone: string | null;
      email: string | null;
      hasAnyIdentity: boolean;
    },
  ): Promise<number> {
    if (!identity.hasAnyIdentity) {
      return 0;
    }

    const qb = this.usageRepo
      .createQueryBuilder('usage')
      .where('usage.couponId = :couponId', { couponId })
      .andWhere('usage.status = :status', { status: 'applied' })
      .andWhere('usage.isActive = :isActive', { isActive: true });

    if (identity.clientId !== null) {
      qb.andWhere('usage.clientId = :clientId', { clientId: identity.clientId });
      return qb.getCount();
    }

    qb.andWhere(
      new Brackets((b) => {
        if (identity.phone) {
          b.where('usage.customerPhone = :phone', { phone: identity.phone });
        }
        if (identity.email) {
          if (identity.phone) {
            b.orWhere('usage.customerEmail = :email', { email: identity.email });
          } else {
            b.where('usage.customerEmail = :email', { email: identity.email });
          }
        }
      }),
    );

    return qb.getCount();
  }

  private resolveUsageIdentity(input: {
    clientId?: number | null;
    phone?: string | null;
    email?: string | null;
  }): {
    clientId: number | null;
    phone: string | null;
    email: string | null;
    hasAnyIdentity: boolean;
  } {
    const clientId =
      input.clientId !== undefined &&
      input.clientId !== null &&
      Number.isInteger(Number(input.clientId)) &&
      Number(input.clientId) > 0
        ? Number(input.clientId)
        : null;

    const phone = this.normalizePhone(input.phone);
    const email = this.normalizeEmail(input.email);

    return {
      clientId,
      phone,
      email,
      hasAnyIdentity: clientId !== null || Boolean(phone) || Boolean(email),
    };
  }

  private normalizeCode(value: string): string {
    return value.trim().toUpperCase();
  }

  private normalizePhone(value?: string | null): string | null {
    const normalized = value?.trim() || '';
    return normalized || null;
  }

  private normalizeEmail(value?: string | null): string | null {
    const normalized = value?.trim().toLowerCase() || '';
    return normalized || null;
  }

  private roundMoney(value: number): number {
    const rounded = Math.round((Number(value) + Number.EPSILON) * 100) / 100;
    return Number.isFinite(rounded) ? rounded : 0;
  }

  private toMoneyString(value: number): string {
    return this.roundMoney(value).toFixed(2);
  }
}
