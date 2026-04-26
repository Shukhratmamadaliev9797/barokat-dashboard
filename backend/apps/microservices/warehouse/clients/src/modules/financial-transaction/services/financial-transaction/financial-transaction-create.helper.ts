import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import { FinancialAccountService } from '../../../financial-account/services/financial-account.service';
import { CreateFinancialTransactionDto } from '../../dto/create-financial-transaction.dto';
import {
  PAYMENT_METHODS,
  REFERENCE_TYPES,
  SUPPORTED_CURRENCIES,
  TRANSACTION_DIRS,
  TRANSACTION_TYPES,
  type PaymentMethod,
  type ReferenceType,
  type SupportedCurrency,
} from '../../helpers/financial-transaction.enums';

export type NormalizedFinancialTransactionCreate = {
  financialAccountId: number;
  type: (typeof TRANSACTION_TYPES)[number];
  direction: (typeof TRANSACTION_DIRS)[number];
  amount: number;
  currency: SupportedCurrency;
  exchangeRate: number;
  amountInUzs: number;
  paymentMethod?: PaymentMethod;
  referenceId?: number;
  referenceType?: ReferenceType;
  branchId?: number;
  transactionDate: Date;
  notes?: string;
};

export async function normalizeFinancialTransactionCreateDto(
  dto: CreateFinancialTransactionDto,
  financialAccountService: FinancialAccountService,
  qr?: QueryRunner,
): Promise<NormalizedFinancialTransactionCreate> {
  const financialAccountId = Number(dto.financialAccountId);
  if (!Number.isInteger(financialAccountId) || financialAccountId <= 0) {
    throw new BadRequestException(
      'financialAccountId must be a positive integer',
    );
  }

  const account = await financialAccountService.findActiveById(
    financialAccountId,
    qr,
  );
  if (!account) {
    throw new BadRequestException(
      `Financial account ${financialAccountId} not found`,
    );
  }

  const type = String(dto.type ?? '').toUpperCase();
  if (!TRANSACTION_TYPES.includes(type as (typeof TRANSACTION_TYPES)[number])) {
    throw new BadRequestException('Invalid transaction type');
  }

  const direction = String(dto.direction ?? '').toUpperCase();
  if (
    !TRANSACTION_DIRS.includes(direction as (typeof TRANSACTION_DIRS)[number])
  ) {
    throw new BadRequestException('Invalid transaction direction');
  }

  const amount = Number(dto.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new BadRequestException('amount must be greater than 0');
  }

  const currency = String(
    dto.currency ?? '',
  ).toUpperCase() as SupportedCurrency;
  if (!SUPPORTED_CURRENCIES.includes(currency)) {
    throw new BadRequestException('Unsupported currency');
  }

  const paymentMethod = dto.paymentMethod
    ? (String(dto.paymentMethod).toUpperCase() as PaymentMethod)
    : undefined;
  if (paymentMethod && !PAYMENT_METHODS.includes(paymentMethod)) {
    throw new BadRequestException('Unsupported payment method');
  }

  const referenceType = dto.referenceType
    ? (String(dto.referenceType) as ReferenceType)
    : undefined;
  if (referenceType && !REFERENCE_TYPES.includes(referenceType)) {
    throw new BadRequestException('Unsupported reference type');
  }

  const referenceId =
    dto.referenceId == null ? undefined : Number(dto.referenceId);
  if (
    referenceId != null &&
    (!Number.isInteger(referenceId) || referenceId <= 0)
  ) {
    throw new BadRequestException('referenceId must be a positive integer');
  }

  const branchId = dto.branchId == null ? undefined : Number(dto.branchId);
  if (branchId != null && (!Number.isInteger(branchId) || branchId <= 0)) {
    throw new BadRequestException('branchId must be a positive integer');
  }

  const transactionDate =
    dto.transactionDate instanceof Date
      ? dto.transactionDate
      : new Date(dto.transactionDate as unknown as string);
  if (Number.isNaN(transactionDate.getTime())) {
    throw new BadRequestException('transactionDate must be a valid date');
  }

  let exchangeRate = Number(dto.exchangeRate ?? 1);
  if (currency === 'UZS' || currency === 'CARD') exchangeRate = 1;
  if (
    currency === 'USD' &&
    (!Number.isFinite(exchangeRate) || exchangeRate <= 0)
  ) {
    throw new BadRequestException('USD transaction requires exchangeRate > 0');
  }
  if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
    throw new BadRequestException('exchangeRate must be greater than 0');
  }

  return {
    financialAccountId,
    type: type as (typeof TRANSACTION_TYPES)[number],
    direction: direction as (typeof TRANSACTION_DIRS)[number],
    amount: round2(amount),
    currency,
    exchangeRate: round4(exchangeRate),
    amountInUzs: round2(amount * exchangeRate),
    paymentMethod,
    referenceId,
    referenceType,
    branchId,
    transactionDate,
    notes: dto.notes?.trim() || undefined,
  };
}

export function fixed2(value: number): string {
  return round2(value).toFixed(2);
}

export function fixed4(value: number): string {
  return round4(value).toFixed(4);
}

function round2(value: number): number {
  return Number(value.toFixed(2));
}

function round4(value: number): number {
  return Number(value.toFixed(4));
}
