import { BadRequestException } from '@nestjs/common';
import type { EntityManager } from 'typeorm';
import type { OnlineOrder } from '../entities/online-order.entity';

type TxDirection = 'DEBIT' | 'CREDIT';
type TxType = 'SALE' | 'CUSTOMER_PAYMENT';

function toMoney(value: unknown): number {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric)) return 0;
  return Number(numeric.toFixed(2));
}

function toMoneyString(value: number): string {
  return toMoney(value).toFixed(2);
}

function resolvePaymentMethod(provider?: string | null): 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER' {
  const normalized = String(provider ?? '')
    .trim()
    .toLowerCase();

  if (normalized.includes('transfer') || normalized.includes('bank') || normalized.includes('otkaz')) {
    return 'TRANSFER';
  }
  if (normalized.includes('cash') || normalized.includes('naqd') || normalized.includes('som')) {
    return 'CASH_UZS';
  }
  if (normalized.includes('usd') || normalized.includes('dollar')) {
    return 'CASH_USD';
  }
  return 'CARD';
}

function resolveCurrency(order: OnlineOrder, paymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER'): 'UZS' | 'USD' | 'CARD' {
  if (paymentMethod === 'CARD') return 'CARD';
  if (paymentMethod === 'CASH_USD') return 'USD';
  const normalized = String(order.currency ?? '')
    .trim()
    .toUpperCase();
  if (normalized === 'USD') return 'USD';
  return 'UZS';
}

async function resolveUsdRate(manager: EntityManager): Promise<number> {
  const rows = await manager.query<Array<{ rate: string | number | null }>>(
    `
      SELECT rate
      FROM exchange_rate
      WHERE base_currency = 'USD'
        AND quote_currency = 'UZS'
        AND "isActive" = true
      ORDER BY effective_from DESC, id DESC
      LIMIT 1
    `,
  );
  const rate = Number(rows?.[0]?.rate ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) return 1;
  return Number(rate.toFixed(4));
}

async function ensureOnlineClientFinancialAccountId(
  manager: EntityManager,
  onlineClientId: number,
): Promise<number> {
  const existingRows = await manager.query<Array<{ id: number | string }>>(
    `
      SELECT id
      FROM financial_account
      WHERE owner_type = 'online_client'
        AND owner_id = $1
        AND "isActive" = true
      ORDER BY id DESC
      LIMIT 1
    `,
    [onlineClientId],
  );
  const existingId = Number(existingRows?.[0]?.id ?? 0);
  if (Number.isInteger(existingId) && existingId > 0) return existingId;

  try {
    const inserted = await manager.query<Array<{ id: number | string }>>(
      `
        INSERT INTO financial_account
          (owner_type, owner_id, notes, "isActive", "createdAt", "updatedAt")
        VALUES
          ('online_client', $1, 'Auto-created for online-shop akt-sverka', true, NOW(), NOW())
        RETURNING id
      `,
      [onlineClientId],
    );
    const insertedId = Number(inserted?.[0]?.id ?? 0);
    if (Number.isInteger(insertedId) && insertedId > 0) return insertedId;
  } catch (error: unknown) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code ?? '')
        : '';
    if (code !== '23505') throw error;
  }

  const fallbackRows = await manager.query<Array<{ id: number | string }>>(
    `
      SELECT id
      FROM financial_account
      WHERE owner_type = 'online_client'
        AND owner_id = $1
        AND "isActive" = true
      ORDER BY id DESC
      LIMIT 1
    `,
    [onlineClientId],
  );
  const fallbackId = Number(fallbackRows?.[0]?.id ?? 0);
  if (Number.isInteger(fallbackId) && fallbackId > 0) return fallbackId;
  throw new BadRequestException("Onlayn mijoz uchun financial_account yaratib bo'lmadi");
}

async function insertFinancialTransaction(params: {
  manager: EntityManager;
  financialAccountId: number;
  type: TxType;
  direction: TxDirection;
  amount: number;
  currency: 'UZS' | 'USD' | 'CARD';
  exchangeRate: number;
  paymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER' | null;
  referenceType: string;
  referenceId: number;
  transactionDate: Date;
  notes: string;
}): Promise<void> {
  const {
    manager,
    financialAccountId,
    type,
    direction,
    amount,
    currency,
    exchangeRate,
    paymentMethod,
    referenceType,
    referenceId,
    transactionDate,
    notes,
  } = params;

  const safeAmount = toMoney(amount);
  if (safeAmount <= 0) return;
  const safeRate = currency === 'USD' ? Number(exchangeRate.toFixed(4)) : 1;
  const amountInUzs = currency === 'USD' ? toMoney(safeAmount * safeRate) : safeAmount;

  await manager.query(
    `
      INSERT INTO financial_transaction
        (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
         payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
         "isActive", "createdAt", "updatedAt")
      VALUES
        ($1, $2, $3, $4, $5, $6, $7,
         $8, $9, $10, NULL, $11, $12,
         true, NOW(), NOW())
    `,
    [
      financialAccountId,
      type,
      direction,
      toMoneyString(safeAmount),
      currency,
      safeRate.toFixed(4),
      toMoneyString(amountInUzs),
      paymentMethod,
      referenceId,
      referenceType,
      transactionDate.toISOString(),
      notes,
    ],
  );
}

export async function postOnlineOrderPaidLedger(params: {
  manager: EntityManager;
  order: OnlineOrder;
  paymentProvider?: string | null;
}): Promise<void> {
  const { manager, order, paymentProvider } = params;
  const clientId = Number(order.clientId ?? 0);
  if (!Number.isInteger(clientId) || clientId <= 0) return;

  const financialAccountId = await ensureOnlineClientFinancialAccountId(manager, clientId);
  const paymentMethod = resolvePaymentMethod(paymentProvider ?? order.paymentProvider);
  const currency = resolveCurrency(order, paymentMethod);
  const exchangeRate = currency === 'USD' ? await resolveUsdRate(manager) : 1;
  const amount = toMoney(order.total);
  const txDate = order.paidAt ?? new Date();

  await insertFinancialTransaction({
    manager,
    financialAccountId,
    type: 'SALE',
    direction: 'DEBIT',
    amount,
    currency,
    exchangeRate,
    paymentMethod: null,
    referenceType: 'online_order_sale',
    referenceId: order.id,
    transactionDate: txDate,
    notes: `Onlayn buyurtma #${order.orderNumber} sotildi`,
  });

  await insertFinancialTransaction({
    manager,
    financialAccountId,
    type: 'CUSTOMER_PAYMENT',
    direction: 'CREDIT',
    amount,
    currency,
    exchangeRate,
    paymentMethod,
    referenceType: 'online_order_payment',
    referenceId: order.id,
    transactionDate: txDate,
    notes: `Onlayn buyurtma #${order.orderNumber} to'lovi`,
  });
}

export async function postOnlineOrderCancelLedger(params: {
  manager: EntityManager;
  order: OnlineOrder;
}): Promise<void> {
  const { manager, order } = params;
  const clientId = Number(order.clientId ?? 0);
  if (!Number.isInteger(clientId) || clientId <= 0) return;
  const financialAccountId = await ensureOnlineClientFinancialAccountId(manager, clientId);
  const paymentMethod = resolvePaymentMethod(order.paymentProvider);
  const currency = resolveCurrency(order, paymentMethod);
  const exchangeRate = currency === 'USD' ? await resolveUsdRate(manager) : 1;
  const amount = toMoney(order.total);
  const txDate = new Date();

  await insertFinancialTransaction({
    manager,
    financialAccountId,
    type: 'SALE',
    direction: 'CREDIT',
    amount,
    currency,
    exchangeRate,
    paymentMethod: null,
    referenceType: 'online_order_cancel',
    referenceId: order.id,
    transactionDate: txDate,
    notes: `Onlayn buyurtma #${order.orderNumber} bekor qilindi (savdo teskari yozuv)`,
  });

  await insertFinancialTransaction({
    manager,
    financialAccountId,
    type: 'CUSTOMER_PAYMENT',
    direction: 'DEBIT',
    amount,
    currency,
    exchangeRate,
    paymentMethod,
    referenceType: 'online_order_cancel',
    referenceId: order.id,
    transactionDate: txDate,
    notes: `Onlayn buyurtma #${order.orderNumber} bekor qilindi (to'lov teskari yozuv)`,
  });
}

export async function postOnlineOrderRefundLedger(params: {
  manager: EntityManager;
  order: OnlineOrder;
  refundId: number;
  amount: number;
}): Promise<void> {
  const { manager, order, refundId, amount } = params;
  const clientId = Number(order.clientId ?? 0);
  if (!Number.isInteger(clientId) || clientId <= 0) return;
  const financialAccountId = await ensureOnlineClientFinancialAccountId(manager, clientId);
  const paymentMethod = resolvePaymentMethod(order.paymentProvider);
  const currency = resolveCurrency(order, paymentMethod);
  const exchangeRate = currency === 'USD' ? await resolveUsdRate(manager) : 1;
  const txDate = new Date();

  await insertFinancialTransaction({
    manager,
    financialAccountId,
    type: 'SALE',
    direction: 'CREDIT',
    amount,
    currency,
    exchangeRate,
    paymentMethod: null,
    referenceType: 'online_order_refund',
    referenceId: refundId,
    transactionDate: txDate,
    notes: `Onlayn buyurtma #${order.orderNumber} refund (savdo teskari yozuv)`,
  });

  await insertFinancialTransaction({
    manager,
    financialAccountId,
    type: 'CUSTOMER_PAYMENT',
    direction: 'DEBIT',
    amount,
    currency,
    exchangeRate,
    paymentMethod,
    referenceType: 'online_order_refund',
    referenceId: refundId,
    transactionDate: txDate,
    notes: `Onlayn buyurtma #${order.orderNumber} refund to'lovi`,
  });
}

