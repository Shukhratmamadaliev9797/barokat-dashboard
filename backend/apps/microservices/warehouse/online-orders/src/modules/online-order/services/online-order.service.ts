import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, EntityManager, Repository } from 'typeorm';
import { CreateOnlineOrderDto } from '../dto/create-online-order.dto';
import {
  CancelOnlineOrderDto,
  ConfirmOnlineOrderPaymentDto,
  DeliverOnlineOrderDto,
  RejectOnlineOrderDto,
  RequestOnlineOrderPaymentDto,
} from '../dto/update-online-order-status.dto';
import { OnlineOrderLine } from '../entities/online-order-line.entity';
import {
  ONLINE_ORDER_STATUSES,
  type OnlineOrderStatus,
  OnlineOrder,
} from '../entities/online-order.entity';
import { OnlineSavedCard } from '../entities/online-saved-card.entity';
import type { OnlineOrderResponseDto } from '../dto/online-order-response.dto';
import { toOnlineOrderResponse } from '../transformers/online-order.transformer';
import type {
  OnlineSavedCardResponseDto,
  UpsertOnlineSavedCardDto,
} from '../dto/online-saved-card.dto';
import {
  generateNextOrderNumber,
  groupOrderItems,
  resolveDeliveryMeta,
  toMoney,
} from './online-order.service-order.helper';
import {
  archiveOrder,
  cancelOrder,
  confirmOrderPayment,
  markOrderChecked,
  markOrderDelivered,
  rejectOrder,
  requestOrderPayment,
} from './online-order.service-workflow.helper';
import { OnlineCoupon } from '../entities/online-coupon.entity';
import { OnlineCouponUsage } from '../entities/online-coupon-usage.entity';

type ResolvedCouponCheckout = {
  valid: boolean;
  reason: string | null;
  coupon: OnlineCoupon | null;
  subtotal: number;
  deliveryFee: number;
  totalBeforeCoupon: number;
  discountAmount: number;
  finalTotal: number;
};

@Injectable()
export class OnlineOrderService {
  constructor(
    @InjectRepository(OnlineOrder)
    private readonly orderRepo: Repository<OnlineOrder>,
    @InjectRepository(OnlineOrderLine)
    private readonly lineRepo: Repository<OnlineOrderLine>,
    @InjectRepository(OnlineCoupon)
    private readonly couponRepo: Repository<OnlineCoupon>,
    @InjectRepository(OnlineCouponUsage)
    private readonly couponUsageRepo: Repository<OnlineCouponUsage>,
    @InjectRepository(OnlineSavedCard)
    private readonly savedCardRepo: Repository<OnlineSavedCard>,
  ) {}

  async create(dto: CreateOnlineOrderDto): Promise<OnlineOrderResponseDto> {
    const grouped = groupOrderItems(dto);
    const { deliveryType, pickupPoint } = resolveDeliveryMeta(dto);

    const subtotal = [...grouped.values()].reduce(
      (sum, item) => sum + item.quantity * item.finalUnitPrice,
      0,
    );
    const deliveryFee = Math.max(0, Number(dto.deliveryFee ?? 0));

    const resolvedCoupon = await this.resolveCouponForCheckout({
      code: dto.couponCode,
      subtotal,
      deliveryFee,
      clientId: dto.clientId,
      phone: dto.phone,
      email: dto.email,
    });

    if (!resolvedCoupon.valid) {
      throw new BadRequestException(resolvedCoupon.reason ?? 'Kupon noto‘g‘ri');
    }

    const order = await this.orderRepo.manager.transaction(async (tx) => {
      const requestNumber = await generateNextOrderNumber(
        tx.getRepository(OnlineOrder),
      );

      const created = await tx.getRepository(OnlineOrder).save(
        tx.getRepository(OnlineOrder).create({
          orderNumber: requestNumber,
          clientId: dto.clientId ?? null,
          status: 'created',
          customerName: dto.customerName.trim(),
          phone: dto.phone?.trim() || null,
          email: dto.email?.trim() || null,
          region: dto.region.trim(),
          district: dto.district.trim(),
          addressLine: dto.addressLine.trim(),
          apartmentOrOffice: dto.apartmentOrOffice?.trim() || null,
          entrance: dto.entrance?.trim() || null,
          floor: dto.floor?.trim() || null,
          intercom: dto.intercom?.trim() || null,
          courierNote: dto.courierNote?.trim() || null,
          deliveryType,
          pickupPoint,
          notes: dto.notes?.trim() || null,
          subtotal: toMoney(subtotal),
          deliveryFee: toMoney(deliveryFee),
          totalBeforeCoupon: toMoney(resolvedCoupon.totalBeforeCoupon),
          couponDiscountAmount: toMoney(resolvedCoupon.discountAmount),
          couponId: resolvedCoupon.coupon?.id ?? null,
          couponCode: resolvedCoupon.coupon?.normalizedCode ?? null,
          couponDiscountType: resolvedCoupon.coupon?.discountType ?? null,
          couponDiscountValue:
            resolvedCoupon.coupon === null
              ? null
              : toMoney(Number(resolvedCoupon.coupon.discountValue)),
          total: toMoney(resolvedCoupon.finalTotal),
          currency: 'UZS',
        }),
      );

      const lines = [...grouped.entries()].map(([bookVariantId, value]) =>
        tx.getRepository(OnlineOrderLine).create({
          orderId: created.id,
          bookVariantId,
          titleSnapshot: value.titleSnapshot ?? null,
          quantity: value.quantity,
          originalUnitPrice: toMoney(value.originalUnitPrice),
          finalUnitPrice: toMoney(value.finalUnitPrice),
          discountId: value.discountId,
          discountType: value.discountType,
          discountValue:
            value.discountValue === null || value.discountValue === undefined
              ? null
              : toMoney(value.discountValue),
          discountAmountPerUnit: toMoney(value.discountAmountPerUnit),
          lineDiscountTotal: toMoney(value.discountAmountPerUnit * value.quantity),
        }),
      );
      await tx.getRepository(OnlineOrderLine).save(lines);

      if (resolvedCoupon.coupon) {
        await this.recordCouponUsageInTx(tx, {
          couponId: resolvedCoupon.coupon.id,
          orderId: created.id,
          clientId: created.clientId ?? null,
          phone: created.phone ?? null,
          email: created.email ?? null,
          codeSnapshot: resolvedCoupon.coupon.normalizedCode,
          discountAmount: resolvedCoupon.discountAmount,
          subtotal: resolvedCoupon.subtotal,
          finalTotal: resolvedCoupon.finalTotal,
        });
      }

      return created;
    });

    return this.findOne(order.id);
  }

  async findAll(status?: OnlineOrderStatus): Promise<OnlineOrderResponseDto[]> {
    if (status && !ONLINE_ORDER_STATUSES.includes(status)) {
      throw new BadRequestException('Invalid status filter');
    }

    const where = status
      ? ({ isActive: true, status } as const)
      : ({ isActive: true } as const);

    const orders = await this.orderRepo.find({
      where,
      order: { createdAt: 'DESC', id: 'DESC' },
    });
    if (orders.length === 0) return [];

    const orderIds = orders.map((item) => item.id);
    const lines = await this.lineRepo.find({
      where: orderIds.map((orderId) => ({ orderId, isActive: true })),
      order: { id: 'ASC' },
    });

    const linesByOrder = new Map<number, OnlineOrderLine[]>();
    for (const line of lines) {
      if (!linesByOrder.has(line.orderId)) linesByOrder.set(line.orderId, []);
      linesByOrder.get(line.orderId)?.push(line);
    }

    return orders.map((order) =>
      toOnlineOrderResponse(order, linesByOrder.get(order.id) ?? []),
    );
  }

  async findByClient(
    clientId: number,
    identity?: { phone?: string; email?: string },
  ): Promise<OnlineOrderResponseDto[]> {
    const normalizedPhone = identity?.phone?.trim();
    const normalizedEmail = identity?.email?.trim().toLowerCase();

    const qb = this.orderRepo
      .createQueryBuilder('order')
      .where('order."isActive" = true')
      .andWhere('order.client_id = :clientId', { clientId });

    if (normalizedPhone || normalizedEmail) {
      qb.andWhere(
        new Brackets((sub) => {
          if (normalizedPhone) {
            sub.orWhere('order.phone = :phone', { phone: normalizedPhone });
          }
          if (normalizedEmail) {
            sub.orWhere('LOWER(order.email) = :email', { email: normalizedEmail });
          }
        }),
      );
    }

    const orders = await qb
      .orderBy('order."createdAt"', 'DESC')
      .addOrderBy('order.id', 'DESC')
      .getMany();

    if (orders.length === 0) return [];

    const orderIds = orders.map((item) => item.id);
    const lines = await this.lineRepo.find({
      where: orderIds.map((orderId) => ({ orderId, isActive: true })),
      order: { id: 'ASC' },
    });

    const linesByOrder = new Map<number, OnlineOrderLine[]>();
    for (const line of lines) {
      if (!linesByOrder.has(line.orderId)) linesByOrder.set(line.orderId, []);
      linesByOrder.get(line.orderId)?.push(line);
    }

    return orders.map((order) =>
      toOnlineOrderResponse(order, linesByOrder.get(order.id) ?? []),
    );
  }

  async findOne(id: number): Promise<OnlineOrderResponseDto> {
    const order = await this.orderRepo.findOne({
      where: { id, isActive: true },
    });
    if (!order) throw new NotFoundException('Online order not found');

    const lines = await this.lineRepo.find({
      where: { orderId: order.id, isActive: true },
      order: { id: 'ASC' },
    });
    return toOnlineOrderResponse(order, lines);
  }

  async markChecked(
    id: number,
    actorUserId: string,
  ): Promise<OnlineOrderResponseDto> {
    await markOrderChecked(this.orderRepo, id, actorUserId);
    return this.findOne(id);
  }

  async requestPayment(
    id: number,
    dto: RequestOnlineOrderPaymentDto,
  ): Promise<OnlineOrderResponseDto> {
    await requestOrderPayment(this.orderRepo, id, dto);
    return this.findOne(id);
  }

  async confirmPayment(
    id: number,
    dto: ConfirmOnlineOrderPaymentDto,
  ): Promise<OnlineOrderResponseDto> {
    await confirmOrderPayment(this.orderRepo, id, dto);
    return this.findOne(id);
  }

  async reject(
    id: number,
    dto: RejectOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    await rejectOrder(this.orderRepo, id, dto);
    await this.releaseCouponUsageByOrderId(id, 'order_rejected');
    return this.findOne(id);
  }

  async cancel(
    id: number,
    dto: CancelOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    await cancelOrder(this.orderRepo, id, dto);
    await this.releaseCouponUsageByOrderId(id, 'order_cancelled');
    return this.findOne(id);
  }

  async markDelivered(
    id: number,
    dto: DeliverOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    await markOrderDelivered(this.orderRepo, id, dto);
    return this.findOne(id);
  }

  async archive(id: number, actorUserId = 'system'): Promise<void> {
    await archiveOrder(this.orderRepo, id, actorUserId);
  }

  async listSavedCards(clientId: number): Promise<OnlineSavedCardResponseDto[]> {
    const cards = await this.savedCardRepo.find({
      where: { clientId, isActive: true },
      order: { isDefault: 'DESC', updatedAt: 'DESC', id: 'DESC' },
    });
    return cards.map((card) => this.toSavedCardResponse(card));
  }

  async upsertSavedCard(
    clientId: number,
    dto: UpsertOnlineSavedCardDto,
  ): Promise<OnlineSavedCardResponseDto> {
    const cardNumber = this.normalizeCardNumber(dto.cardNumber);
    const expiry = this.normalizeExpiry(dto.expiry);
    const cardholderName = dto.cardholderName.trim();

    if (cardholderName.length < 2) {
      throw new BadRequestException("Karta egasining ismi noto'g'ri");
    }
    if (cardNumber.length < 12 || cardNumber.length > 19) {
      throw new BadRequestException("Karta raqami noto'g'ri");
    }

    const shouldSetDefault = dto.isDefault ?? true;
    const last4 = cardNumber.slice(-4);

    return this.savedCardRepo.manager.transaction(async (tx) => {
      const repo = tx.getRepository(OnlineSavedCard);
      if (shouldSetDefault) {
        await repo
          .createQueryBuilder()
          .update(OnlineSavedCard)
          .set({ isDefault: false })
          .where('client_id = :clientId AND "isActive" = true', { clientId })
          .execute();
      }

      const existing = await repo.findOne({
        where: { clientId, cardNumber, isActive: true },
      });

      const entity = existing
        ? repo.merge(existing, {
            cardholderName,
            expiry,
            last4,
            isDefault: shouldSetDefault || existing.isDefault,
          })
        : repo.create({
            clientId,
            cardNumber,
            cardholderName,
            expiry,
            last4,
            isDefault: shouldSetDefault,
          });

      const saved = await repo.save(entity);
      return this.toSavedCardResponse(saved);
    });
  }

  async deleteSavedCard(clientId: number, cardId: number): Promise<void> {
    await this.savedCardRepo.manager.transaction(async (tx) => {
      const repo = tx.getRepository(OnlineSavedCard);
      const existing = await repo.findOne({
        where: { id: cardId, clientId, isActive: true },
      });

      if (!existing) {
        throw new BadRequestException("Karta topilmadi");
      }

      const wasDefault = Boolean(existing.isDefault);
      await repo.delete({ id: existing.id, clientId });

      if (!wasDefault) return;

      const nextDefault = await repo.findOne({
        where: { clientId, isActive: true },
        order: { updatedAt: 'DESC', id: 'DESC' },
      });
      if (!nextDefault) return;

      nextDefault.isDefault = true;
      await repo.save(nextDefault);
    });
  }

  private async resolveCouponForCheckout(input: {
    code?: string;
    subtotal: number;
    deliveryFee: number;
    clientId?: number;
    phone?: string;
    email?: string;
  }): Promise<ResolvedCouponCheckout> {
    const subtotal = this.roundMoney(Number(input.subtotal) || 0);
    const deliveryFee = this.roundMoney(Number(input.deliveryFee) || 0);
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
    const coupon = await this.couponRepo.findOne({
      where: { normalizedCode, isActive: true },
    });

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

  private async recordCouponUsageInTx(
    manager: EntityManager,
    input: {
      couponId: number;
      orderId: number;
      clientId?: number | null;
      phone?: string | null;
      email?: string | null;
      codeSnapshot: string;
      discountAmount: number;
      subtotal: number;
      finalTotal: number;
    },
  ): Promise<void> {
    const usageRepo = manager.getRepository(OnlineCouponUsage);

    await usageRepo.save(
      usageRepo.create({
        couponId: input.couponId,
        orderId: input.orderId,
        clientId: input.clientId ?? null,
        customerPhone: this.normalizePhone(input.phone),
        customerEmail: this.normalizeEmail(input.email),
        codeSnapshot: this.normalizeCode(input.codeSnapshot),
        discountAmount: toMoney(input.discountAmount),
        subtotalSnapshot: toMoney(input.subtotal),
        totalSnapshot: toMoney(input.finalTotal),
        status: 'applied',
      }),
    );
  }

  private async releaseCouponUsageByOrderId(
    orderId: number,
    reason = 'order_cancelled',
  ): Promise<void> {
    await this.couponUsageRepo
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

  private async countAppliedUsages(couponId: number): Promise<number> {
    return this.couponUsageRepo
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

    const qb = this.couponUsageRepo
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

  private toSavedCardResponse(card: OnlineSavedCard): OnlineSavedCardResponseDto {
    const last4 = card.last4 || card.cardNumber.slice(-4);
    return {
      id: card.id,
      clientId: card.clientId,
      maskedCardNumber: `**** **** **** ${last4}`,
      last4,
      cardholderName: card.cardholderName,
      expiry: card.expiry,
      isDefault: Boolean(card.isDefault),
      createdAt: card.createdAt,
      updatedAt: card.updatedAt,
    };
  }

  private normalizeCardNumber(value: string): string {
    return String(value ?? '')
      .replace(/\s+/g, '')
      .replace(/-/g, '')
      .trim();
  }

  private normalizeExpiry(value: string): string {
    const raw = String(value ?? '').trim();
    if (/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(raw)) return raw;
    throw new BadRequestException("Karta amal qilish muddati noto'g'ri");
  }
}
