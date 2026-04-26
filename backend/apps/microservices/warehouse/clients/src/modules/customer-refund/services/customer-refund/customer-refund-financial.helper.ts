import { BadRequestException } from '@nestjs/common';
import { EntityManager, Repository } from 'typeorm';
import { Client } from '../../../client/entities/client.entity';
import { FinancialAccountService } from '../../../financial-account/services/financial-account.service';
import { CreateFinancialTransactionDto } from '../../../financial-transaction/dto/create-financial-transaction.dto';
import { FinancialTransaction } from '../../../financial-transaction/entities/financial-transaction.entity';
import { FinancialTransactionService } from '../../../financial-transaction/services/financial-transaction.service';
import {
  CUSTOMER_REFUND_STATUSES,
  CustomerRefund,
} from '../../entities/customer-refund.entity';

function mapFinancialByPaymentType(
  paymentType: string,
  exchangeRateRaw?: string,
) {
  if (paymentType === 'SOM') {
    return {
      currency: 'UZS' as const,
      paymentMethod: 'CASH_UZS' as const,
      exchangeRate: 1,
    };
  }
  if (paymentType === 'KARTA') {
    return {
      currency: 'CARD' as const,
      paymentMethod: 'CARD' as const,
      exchangeRate: 1,
    };
  }
  const exchangeRate = Number(exchangeRateRaw ?? 0);
  if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
    throw new BadRequestException("Dollar to'lovi uchun kurs kiriting");
  }
  return {
    currency: 'USD' as const,
    paymentMethod: 'CASH_USD' as const,
    exchangeRate,
  };
}

async function getOrEnsureClientAccountId(
  clientRepo: Repository<Client>,
  financialAccountService: FinancialAccountService,
  client: Client,
  manager?: EntityManager,
): Promise<number> {
  const targetClientRepo = manager?.getRepository(Client) ?? clientRepo;
  if (client.financialAccountId && client.financialAccountId > 0)
    return client.financialAccountId;

  const account = await financialAccountService.findOrCreate(
    'customer',
    client.id,
  );
  client.financialAccountId = account.id;
  await targetClientRepo.save(client);
  return account.id;
}

export async function postRefundFinancialTransaction(
  args: {
    item: CustomerRefund;
    client: Client;
    clientRepo: Repository<Client>;
    financialAccountService: FinancialAccountService;
    financialTransactionService: FinancialTransactionService;
  },
  manager?: EntityManager,
): Promise<void> {
  const {
    item,
    client,
    clientRepo,
    financialAccountService,
    financialTransactionService,
  } = args;
  if (!CUSTOMER_REFUND_STATUSES.includes(item.status)) {
    throw new BadRequestException(
      "Xaridor qo'shimcha to'lovi statusi noto'g'ri",
    );
  }

  const accountId = await getOrEnsureClientAccountId(
    clientRepo,
    financialAccountService,
    client,
    manager,
  );
  const amount = Number(item.customerAmount ?? 0);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new BadRequestException('Hujjat summasi noto‘g‘ri');
  }

  const mapped = mapFinancialByPaymentType(item.paymentType, item.exchangeRate);
  const payload: CreateFinancialTransactionDto = {
    financialAccountId: accountId,
    type: 'CUSTOMER_PAYMENT',
    direction: 'DEBIT',
    amount,
    currency: mapped.currency,
    exchangeRate: mapped.exchangeRate,
    paymentMethod: mapped.paymentMethod,
    referenceId: item.id,
    referenceType: 'customer_refund',
    transactionDate: new Date(item.refundDate),
    notes: `Xaridor qo'shimcha to'lovi #${item.documentNumber}`,
  };
  await financialTransactionService.createEntry(payload, manager?.queryRunner);
}

export async function removeFinancialTransactionsByRefundReference(
  manager: EntityManager,
  refundId: number,
): Promise<number[]> {
  const rows = await manager.query<Array<{ accountId: number | string }>>(
    `
    SELECT DISTINCT financial_account_id AS "accountId"
    FROM financial_transaction
    WHERE "isActive" = true
      AND type = 'CUSTOMER_PAYMENT'
      AND reference_type = 'customer_refund'
      AND reference_id = $1
    `,
    [refundId],
  );

  await manager
    .createQueryBuilder()
    .delete()
    .from(FinancialTransaction)
    .where('"isActive" = true')
    .andWhere(`type = 'CUSTOMER_PAYMENT'`)
    .andWhere(`reference_type = 'customer_refund'`)
    .andWhere('reference_id = :refundId', { refundId })
    .execute();

  return rows
    .map((row) => Number(row.accountId ?? 0))
    .filter((accountId) => Number.isInteger(accountId) && accountId > 0);
}
