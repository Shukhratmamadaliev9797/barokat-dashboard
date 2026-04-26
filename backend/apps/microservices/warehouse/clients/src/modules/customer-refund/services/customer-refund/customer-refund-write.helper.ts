import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Client } from '../../../client/entities/client.entity';
import { CreateCustomerRefundDto } from '../../dto/create-customer-refund.dto';
import { UpdateCustomerRefundDto } from '../../dto/update-customer-refund.dto';
import {
  CUSTOMER_REFUND_PAYMENT_TYPES,
  CustomerRefund,
} from '../../entities/customer-refund.entity';

export function validatePaymentType(paymentType: string): void {
  if (
    !CUSTOMER_REFUND_PAYMENT_TYPES.includes(
      paymentType as (typeof CUSTOMER_REFUND_PAYMENT_TYPES)[number],
    )
  ) {
    throw new BadRequestException('paymentType noto‘g‘ri');
  }
}

export function validateAmounts(
  customerAmountRaw: unknown,
  cashAmountRaw: unknown,
): {
  customerAmount: number;
  cashAmount: number;
} {
  const customerAmount = Number(customerAmountRaw ?? 0);
  const cashAmount = Number(cashAmountRaw ?? customerAmountRaw ?? 0);

  if (!Number.isFinite(customerAmount) || customerAmount <= 0) {
    throw new BadRequestException("Xaridor summasi 0 dan katta bo'lishi kerak");
  }
  if (!Number.isFinite(cashAmount) || cashAmount <= 0) {
    throw new BadRequestException("Kassa summasi 0 dan katta bo'lishi kerak");
  }

  return { customerAmount, cashAmount };
}

export async function getRequiredActiveClient(
  clientRepo: Repository<Client>,
  clientId: number,
): Promise<Client> {
  const client = await clientRepo.findOne({
    where: { id: clientId, isActive: true },
  });
  if (!client) throw new NotFoundException('Xaridor topilmadi');
  return client;
}

export async function generateRefundDocumentNumber(
  repo: Repository<CustomerRefund>,
): Promise<string> {
  const year = new Date().getFullYear();
  const count = await repo
    .createQueryBuilder('d')
    .where('EXTRACT(YEAR FROM d."createdAt") = :year', { year })
    .getCount();
  return `CRF-${year}-${String(count + 1).padStart(4, '0')}`;
}

export function applyCreateDtoToEntity(
  dto: CreateCustomerRefundDto,
  documentNumber: string,
  amounts: { customerAmount: number; cashAmount: number },
): Partial<CustomerRefund> {
  return {
    documentNumber,
    clientId: dto.clientId,
    warehouseName: dto.warehouseName?.trim() || 'Asosiy ombor',
    paymentType: dto.paymentType,
    refundDate: dto.refundDate ? new Date(dto.refundDate) : new Date(),
    dueDate: dto.dueDate?.trim() || undefined,
    exchangeRate: dto.exchangeRate ? String(dto.exchangeRate) : undefined,
    customerAmount: String(amounts.customerAmount.toFixed(2)),
    cashAmount: String(amounts.cashAmount.toFixed(2)),
    status: 'confirmed',
    notes: dto.notes?.trim() || undefined,
    createdByUser: dto.createdByUser?.trim() || undefined,
  };
}

export function applyUpdateDtoToEntity(
  item: CustomerRefund,
  dto: UpdateCustomerRefundDto,
  amounts: { customerAmount: number; cashAmount: number },
): void {
  item.clientId = Number(dto.clientId ?? item.clientId);
  if (dto.warehouseName !== undefined)
    item.warehouseName = dto.warehouseName.trim() || 'Asosiy ombor';
  if (dto.paymentType !== undefined) item.paymentType = dto.paymentType;
  if (dto.refundDate !== undefined) item.refundDate = new Date(dto.refundDate);
  if (dto.dueDate !== undefined)
    item.dueDate = dto.dueDate?.trim() || undefined;
  if (dto.exchangeRate !== undefined) {
    item.exchangeRate = dto.exchangeRate ? String(dto.exchangeRate) : undefined;
  }
  item.customerAmount = String(amounts.customerAmount.toFixed(2));
  item.cashAmount = String(amounts.cashAmount.toFixed(2));
  if (dto.notes !== undefined) item.notes = dto.notes?.trim() || undefined;
  if (dto.createdByUser !== undefined)
    item.createdByUser = dto.createdByUser?.trim() || undefined;
  item.status = 'confirmed';
}
