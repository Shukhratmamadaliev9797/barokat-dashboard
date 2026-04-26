import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Client } from '../../../client/entities/client.entity';
import { CreateCustomerPaymentDto } from '../../dto/create-customer-payment.dto';
import {
  CUSTOMER_PAYMENT_TYPES,
  CustomerPayment,
} from '../../entities/customer-payment.entity';

export function validateCustomerPaymentType(paymentType: string): void {
  if (
    !CUSTOMER_PAYMENT_TYPES.includes(
      paymentType as (typeof CUSTOMER_PAYMENT_TYPES)[number],
    )
  ) {
    throw new BadRequestException('paymentType noto‘g‘ri');
  }
}

export function validateCustomerPaymentAmounts(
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

export async function getRequiredCustomerClient(
  clientRepo: Repository<Client>,
  clientId: number,
): Promise<Client> {
  const client = await clientRepo.findOne({
    where: { id: clientId, isActive: true },
  });
  if (!client) throw new NotFoundException('Xaridor topilmadi');
  return client;
}

export async function generateCustomerPaymentDocumentNumber(
  repo: Repository<CustomerPayment>,
): Promise<string> {
  const year = new Date().getFullYear();
  const count = await repo
    .createQueryBuilder('d')
    .where('EXTRACT(YEAR FROM d."createdAt") = :year', { year })
    .getCount();
  return `CPM-${year}-${String(count + 1).padStart(4, '0')}`;
}

export function buildCustomerPaymentEntity(
  dto: CreateCustomerPaymentDto,
  documentNumber: string,
  amounts: { customerAmount: number; cashAmount: number },
): Partial<CustomerPayment> {
  return {
    documentNumber,
    clientId: dto.clientId,
    warehouseName: dto.warehouseName?.trim() || 'Asosiy ombor',
    paymentType: dto.paymentType,
    paymentDate: dto.paymentDate ? new Date(dto.paymentDate) : new Date(),
    exchangeRate: dto.exchangeRate ? String(dto.exchangeRate) : undefined,
    customerAmount: String(amounts.customerAmount.toFixed(2)),
    cashAmount: String(amounts.cashAmount.toFixed(2)),
    status: 'confirmed',
    notes: dto.notes?.trim() || undefined,
    createdByUser: dto.createdByUser?.trim() || undefined,
  };
}
