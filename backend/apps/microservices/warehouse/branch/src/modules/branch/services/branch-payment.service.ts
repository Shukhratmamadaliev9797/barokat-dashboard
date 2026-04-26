import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BranchBalanceResponseDto } from '../dto/branch-balance-response.dto';
import { BranchPaymentQueryDto } from '../dto/branch-payment-query.dto';
import {
  BranchPaymentItemDto,
  BranchPaymentListResponseDto,
} from '../dto/branch-payment-response.dto';
import { CreateBranchPaymentDto } from '../dto/create-branch-payment.dto';
import { ensureBranchFinancialAccountId } from './branch-payment/branch-payment-account.service';
import { getBranchPaymentBalance } from './branch-payment/branch-payment-balance.service';
import { createBranchPaymentWithManager } from './branch-payment/branch-payment-create.service';
import { hasBranchPaymentTable } from './branch-payment/branch-payment-document-number.helper';
import { listBranchPayments } from './branch-payment/branch-payment-list.service';
import {
  ensureBranchPaymentNotReversed,
  getOriginalBranchPayment,
} from './branch-payment/branch-payment-query.service';
import {
  getMutationAffectedCount,
  mapPaymentType,
} from './branch-payment/branch-payment.types';

@Injectable()
export class BranchPaymentService {
  constructor(private readonly dataSource: DataSource) {}

  async list(
    query: BranchPaymentQueryDto,
  ): Promise<BranchPaymentListResponseDto> {
    return listBranchPayments(this.dataSource, query);
  }

  async create(dto: CreateBranchPaymentDto): Promise<BranchPaymentItemDto> {
    return createBranchPaymentWithManager(this.dataSource.manager, dto);
  }

  async update(
    paymentId: number,
    dto: CreateBranchPaymentDto,
  ): Promise<BranchPaymentItemDto> {
    if (!Number.isInteger(paymentId) || paymentId <= 0) {
      throw new BadRequestException('paymentId must be a positive integer');
    }

    return this.dataSource.transaction(async (manager) => {
      await getOriginalBranchPayment(manager, paymentId);
      await ensureBranchPaymentNotReversed(manager, paymentId);

      const branchId = Number(dto.branchId);
      if (!Number.isInteger(branchId) || branchId <= 0) {
        throw new BadRequestException('branchId must be a positive integer');
      }

      const branchRows = await manager.query<
        Array<{ id: number | string; name: string | null }>
      >(
        `
        SELECT id, name
        FROM branch
        WHERE id = $1
          AND "isActive" = true
        LIMIT 1
        `,
        [branchId],
      );
      const branch = branchRows[0];
      if (!branch) throw new NotFoundException('Fillial topilmadi');

      const amount = Number(dto.amount ?? 0);
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new BadRequestException('amount must be greater than 0');
      }

      const mapped = mapPaymentType(dto.paymentType, dto.exchangeRate);
      const transactionDate = dto.transactionDate
        ? new Date(dto.transactionDate)
        : new Date();
      if (Number.isNaN(transactionDate.getTime())) {
        throw new BadRequestException('transactionDate must be a valid date');
      }

      const accountId = await ensureBranchFinancialAccountId(branchId, manager);

      const updated = await manager.query<Array<{ id: number | string }>>(
        `
        UPDATE financial_transaction
        SET financial_account_id = $2,
            amount = $3,
            currency = $4,
            exchange_rate = $5,
            amount_in_uzs = $6,
            payment_method = $7,
            reference_id = $8,
            branch_id = $8,
            transaction_date = $9,
            notes = $10,
            "updatedAt" = NOW()
        WHERE id = $1
          AND "isActive" = true
          AND reference_type = 'branch_payment'
        RETURNING id
        `,
        [
          paymentId,
          accountId,
          amount.toFixed(2),
          mapped.currency,
          mapped.exchangeRate.toFixed(4),
          (amount * mapped.exchangeRate).toFixed(2),
          mapped.paymentMethod,
          branchId,
          transactionDate.toISOString(),
          dto.notes?.trim() || null,
        ],
      );

      if (getMutationAffectedCount(updated) <= 0) {
        throw new NotFoundException("To'lov topilmadi");
      }

      const fallbackDocumentNumber = `BPM-${transactionDate.getFullYear()}-${String(paymentId).padStart(4, '0')}`;
      let documentNumber = fallbackDocumentNumber;

      if (await hasBranchPaymentTable(manager)) {
        const existingDocRow = await manager.query<
          Array<{ documentNumber?: string | null }>
        >(
          `
          SELECT document_number AS "documentNumber"
          FROM branch_payment
          WHERE financial_transaction_id = $1
            AND "isActive" = true
          LIMIT 1
          `,
          [paymentId],
        );
        const rawDocumentNumber = String(
          existingDocRow[0]?.documentNumber ?? '',
        ).trim();
        documentNumber = rawDocumentNumber || fallbackDocumentNumber;

        const updatedBranchPayment = await manager.query<Array<{ id: number }>>(
          `
          UPDATE branch_payment
          SET branch_id = $2,
              document_number = $3,
              payment_type = $4,
              amount = $5,
              currency = $6,
              exchange_rate = $7,
              payment_method = $8,
              transaction_date = $9,
              notes = $10,
              status = 'active',
              reversal_transaction_id = NULL,
              cancelled_at = NULL,
              "isActive" = true,
              "deletedAt" = NULL,
              "updatedAt" = NOW()
          WHERE financial_transaction_id = $1
          RETURNING id
          `,
          [
            paymentId,
            branchId,
            documentNumber,
            dto.paymentType,
            amount.toFixed(2),
            mapped.currency,
            mapped.exchangeRate.toFixed(4),
            mapped.paymentMethod,
            transactionDate.toISOString(),
            dto.notes?.trim() || null,
          ],
        );

        if (updatedBranchPayment.length === 0) {
          await manager.query(
            `
            INSERT INTO branch_payment
              (branch_id, financial_transaction_id, document_number, payment_type, amount, currency, exchange_rate,
               payment_method, transaction_date, notes, status,
               "isActive", "createdAt", "updatedAt")
            VALUES
              ($1, $2, $3, $4, $5, $6, $7,
               $8, $9, $10, 'active',
               true, NOW(), NOW())
            `,
            [
              branchId,
              paymentId,
              documentNumber,
              dto.paymentType,
              amount.toFixed(2),
              mapped.currency,
              mapped.exchangeRate.toFixed(4),
              mapped.paymentMethod,
              transactionDate.toISOString(),
              dto.notes?.trim() || null,
            ],
          );
        }
      }

      return {
        id: paymentId,
        branchId,
        branchName: String(branch.name ?? `Fillial #${branchId}`),
        paymentType: dto.paymentType,
        amount,
        documentNumber,
        transactionDate: transactionDate.toISOString(),
        notes: dto.notes?.trim() || null,
        status: 'active',
      };
    });
  }

  async remove(paymentId: number): Promise<void> {
    if (!Number.isInteger(paymentId) || paymentId <= 0) {
      throw new BadRequestException('paymentId must be a positive integer');
    }

    await this.dataSource.transaction(async (manager) => {
      await getOriginalBranchPayment(manager, paymentId);

      await manager.query(
        `
        DELETE FROM financial_transaction
        WHERE "isActive" = true
          AND reference_type = 'branch_payment_reversal'
          AND reference_id = $1
        `,
        [paymentId],
      );

      const removed = await manager.query<unknown>(
        `
        DELETE FROM financial_transaction
        WHERE id = $1
          AND "isActive" = true
          AND reference_type = 'branch_payment'
        RETURNING id
        `,
        [paymentId],
      );

      if (getMutationAffectedCount(removed) <= 0) {
        throw new NotFoundException("To'lov topilmadi");
      }

      if (await hasBranchPaymentTable(manager)) {
        await manager.query(
          `
          DELETE FROM branch_payment
          WHERE financial_transaction_id = $1
          `,
          [paymentId],
        );
      }
    });
  }

  async getBalance(branchId: number): Promise<BranchBalanceResponseDto> {
    return getBranchPaymentBalance(this.dataSource, branchId);
  }
}
