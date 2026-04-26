import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOnlineOrderDto } from '../dto/create-online-order.dto';
import type {
  OnlineOrderRefundResponseDto,
  PublicOnlineOrderRefundIdentityDto,
  ProcessOnlineOrderRefundDto,
  RequestOnlineOrderRefundDto,
  RequestPublicOnlineOrderRefundDto,
} from '../dto/refund-online-order.dto';
import {
  CancelOnlineOrderDto,
  ConfirmOnlineOrderPaymentDto,
  DeliverOnlineOrderDto,
  RejectOnlineOrderDto,
  RequestOnlineOrderPaymentDto,
} from '../dto/update-online-order-status.dto';
import { OnlineOrderLine } from '../entities/online-order-line.entity';
import {
  type OnlineOrderStatus,
  OnlineOrder,
} from '../entities/online-order.entity';
import { OnlineOrderRefund } from '../entities/online-order-refund.entity';
import { OnlineSavedCard } from '../entities/online-saved-card.entity';
import type { OnlineOrderResponseDto } from '../dto/online-order-response.dto';
import type {
  OnlineSavedCardResponseDto,
  UpsertOnlineSavedCardDto,
} from '../dto/online-saved-card.dto';
import { OnlineNotificationService } from '../../online-notification/services/online-notification.service';
import {
  type CreateOrderCouponSnapshot,
  createOrderWithLines,
  notifyOrderCreated,
} from './online-order.service-create.helper';
import { groupOrderItems } from './online-order.service-order.helper';
import {
  archiveOrder,
  cancelOrder,
  confirmOrderPayment,
  markOrderChecked,
  markOrderDelivered,
  rejectOrder,
  requestOrderPayment,
} from './online-order.service-workflow.helper';
import {
  listRefunds,
  listRefundsPublic,
  processRefund,
  requestRefund,
  requestRefundPublic,
} from './online-order.service-refund.helper';
import {
  findAllOrders,
  findOrderById,
  findOrdersByClient,
} from './online-order.service-read.helper';
import {
  OnlineCouponService,
  type ResolveCouponCheckoutResult,
} from '../../online-coupon/services/online-coupon.service';
import { OnlineDiscountService } from '../../online-discount/services/online-discount.service';
import type { GroupedItem } from './online-order.service-order.helper';
import { OnlineClientSmsService } from '../../online-client/services/online-client-sms.service';
import { OnlineClientService } from '../../online-client/services/online-client.service';

@Injectable()
export class OnlineOrderService {
  private readonly logger = new Logger(OnlineOrderService.name);

  constructor(
    @InjectRepository(OnlineOrder)
    private readonly orderRepo: Repository<OnlineOrder>,
    @InjectRepository(OnlineOrderLine)
    private readonly lineRepo: Repository<OnlineOrderLine>,
    @InjectRepository(OnlineOrderRefund)
    private readonly refundRepo: Repository<OnlineOrderRefund>,
    @InjectRepository(OnlineSavedCard)
    private readonly savedCardRepo: Repository<OnlineSavedCard>,
    private readonly notificationService: OnlineNotificationService,
    private readonly couponService: OnlineCouponService,
    private readonly discountService: OnlineDiscountService,
    private readonly smsService: OnlineClientSmsService,
    private readonly onlineClientService: OnlineClientService,
  ) {}

  async create(dto: CreateOnlineOrderDto): Promise<OnlineOrderResponseDto> {
    const grouped = groupOrderItems(dto);
    await this.ensureDiscountSnapshots(grouped);
    const subtotal = [...grouped.values()].reduce(
      (sum, item) => sum + item.quantity * item.finalUnitPrice,
      0,
    );
    const deliveryFee = Math.max(0, Number(dto.deliveryFee ?? 0));

    const couponResolution = await this.couponService.resolveForCheckout({
      code: dto.couponCode,
      subtotal,
      deliveryFee,
      clientId: dto.clientId,
      phone: dto.phone,
      email: dto.email,
    });

    if (!couponResolution.valid) {
      throw new BadRequestException(couponResolution.reason ?? 'Kupon noto‘g‘ri');
    }

    const couponSnapshot = this.toCouponSnapshot(couponResolution);
    this.ensureCouponSnapshot(couponSnapshot, couponResolution);

    const order = await createOrderWithLines(this.orderRepo, dto, {
      groupedItems: grouped,
      coupon: couponSnapshot,
      afterCreate: couponSnapshot
        ? async (manager, createdOrder) => {
            await this.couponService.recordAppliedUsageInTx(manager, {
              couponId: couponSnapshot.couponId,
              orderId: createdOrder.id,
              clientId: createdOrder.clientId ?? null,
              phone: createdOrder.phone ?? null,
              email: createdOrder.email ?? null,
              codeSnapshot: couponSnapshot.code,
              discountAmount: couponResolution.discountAmount,
              subtotal: couponResolution.subtotal,
              finalTotal: couponResolution.finalTotal,
            });
          }
        : undefined,
    });
    await notifyOrderCreated(this.notificationService, order);
    return this.findOne(order.id);
  }

  async findByClient(
    clientId: number,
    identity?: { phone?: string; email?: string },
  ): Promise<OnlineOrderResponseDto[]> {
    return findOrdersByClient(
      this.orderRepo,
      this.lineRepo,
      clientId,
      identity,
    );
  }

  async findAll(status?: OnlineOrderStatus): Promise<OnlineOrderResponseDto[]> {
    return findAllOrders(this.orderRepo, this.lineRepo, status);
  }

  async findOne(id: number): Promise<OnlineOrderResponseDto> {
    return findOrderById(this.orderRepo, this.lineRepo, id);
  }

  async markChecked(
    id: number,
    actorUserId: string,
  ): Promise<OnlineOrderResponseDto> {
    await markOrderChecked(
      this.orderRepo,
      this.notificationService,
      id,
      actorUserId,
    );
    return this.findOne(id);
  }

  async requestPayment(
    id: number,
    dto: RequestOnlineOrderPaymentDto,
  ): Promise<OnlineOrderResponseDto> {
    await requestOrderPayment(
      this.orderRepo,
      this.notificationService,
      id,
      dto,
    );
    return this.findOne(id);
  }

  async confirmPayment(
    id: number,
    dto: ConfirmOnlineOrderPaymentDto,
  ): Promise<OnlineOrderResponseDto> {
    const paidOrder = await confirmOrderPayment(
      this.orderRepo,
      this.notificationService,
      id,
      dto,
    );
    await this.sendOrderAcceptedSms(paidOrder);
    return this.findOne(id);
  }

  async reject(
    id: number,
    dto: RejectOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    await rejectOrder(this.orderRepo, this.notificationService, id, dto);
    await this.couponService.releaseUsageByOrderId(id, 'order_rejected');
    return this.findOne(id);
  }

  async cancel(
    id: number,
    dto: CancelOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    await cancelOrder(this.orderRepo, this.notificationService, id, dto);
    await this.couponService.releaseUsageByOrderId(id, 'order_cancelled');
    return this.findOne(id);
  }

  async markDelivered(
    id: number,
    dto: DeliverOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    await markOrderDelivered(this.orderRepo, this.notificationService, id, dto);
    return this.findOne(id);
  }

  requestRefundPublic(
    id: number,
    dto: RequestPublicOnlineOrderRefundDto,
  ): Promise<OnlineOrderRefundResponseDto> {
    return requestRefundPublic(this.orderRepo, this.refundRepo, id, dto);
  }

  requestRefund(
    id: number,
    dto: RequestOnlineOrderRefundDto,
  ): Promise<OnlineOrderRefundResponseDto> {
    return requestRefund(this.orderRepo, this.refundRepo, id, dto);
  }

  processRefund(
    id: number,
    refundId: number,
    dto: ProcessOnlineOrderRefundDto,
  ): Promise<OnlineOrderRefundResponseDto> {
    return processRefund(
      this.orderRepo,
      this.refundRepo,
      this.notificationService,
      id,
      refundId,
      dto,
    );
  }

  listRefunds(id: number): Promise<OnlineOrderRefundResponseDto[]> {
    return listRefunds(this.orderRepo, this.refundRepo, id);
  }

  listRefundsPublic(
    id: number,
    identity: PublicOnlineOrderRefundIdentityDto,
  ): Promise<OnlineOrderRefundResponseDto[]> {
    return listRefundsPublic(this.orderRepo, this.refundRepo, id, identity);
  }

  archive(id: number, actorUserId = 'system'): Promise<void> {
    return archiveOrder(this.orderRepo, id, actorUserId);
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
      throw new BadRequestException('Karta egasining ismi noto‘g‘ri');
    }
    if (cardNumber.length < 12 || cardNumber.length > 19) {
      throw new BadRequestException('Karta raqami noto‘g‘ri');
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
        throw new BadRequestException('Karta topilmadi');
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

  private toCouponSnapshot(
    resolved: ResolveCouponCheckoutResult,
  ): CreateOrderCouponSnapshot | null {
    if (!resolved.coupon) return null;

    return {
      couponId: resolved.coupon.id,
      code: resolved.coupon.normalizedCode,
      discountType: resolved.coupon.discountType,
      discountValue: Number(resolved.coupon.discountValue),
      discountAmount: resolved.discountAmount,
    };
  }

  private ensureCouponSnapshot(
    snapshot: CreateOrderCouponSnapshot | null,
    resolved: ResolveCouponCheckoutResult,
  ): void {
    if (!resolved.coupon) return;
    if (!snapshot) {
      throw new BadRequestException('Kupon snapshotini yaratib bo‘lmadi');
    }
    if (!snapshot.code || !snapshot.discountType) {
      throw new BadRequestException('Kupon snapshoti to‘liq emas');
    }
    if (!Number.isFinite(snapshot.discountValue) || snapshot.discountValue < 0) {
      throw new BadRequestException('Kupon snapshot qiymati noto‘g‘ri');
    }
  }

  private async ensureDiscountSnapshots(
    grouped: Map<number, GroupedItem>,
  ): Promise<void> {
    const tasks = [...grouped.entries()].map(async ([bookVariantId, item]) => {
      const inferredPerUnit = this.roundMoney(
        Math.max(0, item.originalUnitPrice - item.finalUnitPrice),
      );
      const normalizedPerUnit = this.roundMoney(
        Math.max(item.discountAmountPerUnit ?? 0, inferredPerUnit),
      );
      item.discountAmountPerUnit = normalizedPerUnit;

      const hasAnyDiscount =
        normalizedPerUnit > 0 ||
        item.discountId !== null ||
        item.discountType !== null ||
        item.discountValue !== null;

      if (!hasAnyDiscount) {
        item.discountId = null;
        item.discountType = null;
        item.discountValue = null;
        return;
      }

      const hasCompleteSnapshot =
        (item.discountId !== null || item.discountType !== null) &&
        item.discountType !== null &&
        item.discountValue !== null &&
        Number.isFinite(item.discountValue) &&
        item.discountValue >= 0;

      if (hasCompleteSnapshot) {
        return;
      }

      const resolved = await this.discountService.resolveActive({
        bookVariantId,
        basePrice: item.originalUnitPrice,
      });

      const activeDiscount = resolved.discount?.entity ?? null;
      if (activeDiscount) {
        item.discountId = activeDiscount.id;
        item.discountType = activeDiscount.discountType;
        item.discountValue = this.roundMoney(Number(activeDiscount.discountValue));
        return;
      }

      item.discountId = null;
      item.discountType = 'fixed_amount';
      item.discountValue = normalizedPerUnit;
    });

    await Promise.all(tasks);
  }

  private async sendOrderAcceptedSms(order: OnlineOrder): Promise<void> {
    const destination = await this.resolveOrderSmsDestination(order);
    if (!destination) return;

    try {
      await this.smsService.sendOrderAcceptedMessage({ to: destination });
    } catch (error) {
      this.logger.warn(
        `Online order #${order.id} uchun SMS yuborilmadi: ${String(error)}`,
      );
    }
  }

  private async resolveOrderSmsDestination(
    order: OnlineOrder,
  ): Promise<string> {
    const directPhone = order.phone?.trim() ?? '';
    if (directPhone) return directPhone;

    const clientId = Number(order.clientId ?? 0);
    if (!Number.isFinite(clientId) || clientId <= 0) return '';

    try {
      const client = await this.onlineClientService.findOne(clientId);
      return client?.telephone?.trim() ?? '';
    } catch (error) {
      this.logger.warn(
        `Online order #${order.id} uchun client telefoni olinmadi: ${String(
          error,
        )}`,
      );
      return '';
    }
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
    throw new BadRequestException('Karta amal qilish muddati noto‘g‘ri');
  }
}
