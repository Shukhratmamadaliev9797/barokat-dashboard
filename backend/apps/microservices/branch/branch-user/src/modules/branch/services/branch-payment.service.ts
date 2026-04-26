import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Branch } from '../entities/branch.entity';
import { BranchPaymentQueryDto } from '../dto/branch-payment-query.dto';
import { CreateBranchPaymentDto } from '../dto/create-branch-payment.dto';
import { BranchBalanceResponseDto } from '../dto/branch-balance-response.dto';
import { BranchPaymentItemDto, BranchPaymentListResponseDto } from '../dto/branch-payment-response.dto';
import { ensureBranchFinancialAccountId } from './branch-payment/branch-payment-account.helper';
import { currencyToPaymentType, mapPaymentType } from './branch-payment/branch-payment-type.helper';

@Injectable()
export class BranchPaymentService {
  constructor(
    @InjectRepository(Branch) private readonly branchRepo: Repository<Branch>,
    private readonly dataSource: DataSource,
  ) {}

  async list(query: BranchPaymentQueryDto): Promise<BranchPaymentListResponseDto> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(200, Math.max(1, Number(query.limit ?? 50)));
    const offset = (page - 1) * limit;

    const params: Array<number | string> = [];
    const where: string[] = [`ft."isActive" = true`, `ft.reference_type = 'branch_payment'`];
    if (query.branchId) {
      params.push(query.branchId);
      where.push(`fa.owner_type = 'branch'`);
      where.push(`fa.owner_id = $${params.length}`);
    } else {
      where.push(`fa.owner_type = 'branch'`);
    }

    const countRows = await this.dataSource.manager.query<Array<{ count: string | number }>>(
      `
      SELECT COUNT(*) AS count
      FROM financial_transaction ft
      JOIN financial_account fa ON fa.id = ft.financial_account_id
      WHERE ${where.join(' AND ')}
      `,
      params,
    );
    const count = Number(countRows[0]?.count ?? 0) || 0;

    const listParams = [...params, limit, offset];
    const rows = await this.dataSource.manager.query<
      Array<{
        id: number | string;
        branchId: number | string;
        branchName: string | null;
        currency: string;
        amount: string | number;
        transactionDate: string;
        notes: string | null;
      }>
    >(
      `
      SELECT
        ft.id,
        fa.owner_id AS "branchId",
        b.name AS "branchName",
        ft.currency,
        ft.amount,
        ft.transaction_date AS "transactionDate",
        ft.notes
      FROM financial_transaction ft
      JOIN financial_account fa ON fa.id = ft.financial_account_id
      LEFT JOIN branch b ON b.id = fa.owner_id
      WHERE ${where.join(' AND ')}
      ORDER BY ft.transaction_date DESC, ft.id DESC
      LIMIT $${listParams.length - 1}
      OFFSET $${listParams.length}
      `,
      listParams,
    );

    return {
      count,
      results: rows.map((row) => ({
        id: Number(row.id),
        branchId: Number(row.branchId),
        branchName: String(row.branchName ?? `Fillial #${row.branchId}`),
        paymentType: currencyToPaymentType(row.currency),
        amount: Number(row.amount ?? 0),
        transactionDate: String(row.transactionDate ?? new Date().toISOString()),
        notes: row.notes ?? null,
      })),
      totalPages: Math.ceil(count / limit) || 1,
      page,
      limit,
    };
  }

  async create(dto: CreateBranchPaymentDto): Promise<BranchPaymentItemDto> {
    const branchId = Number(dto.branchId);
    if (!Number.isInteger(branchId) || branchId <= 0) {
      throw new BadRequestException('branchId must be a positive integer');
    }

    const branch = await this.branchRepo.findOne({ where: { id: branchId, isActive: true } });
    if (!branch) throw new NotFoundException('Fillial topilmadi');

    const accountId = await ensureBranchFinancialAccountId(this.dataSource, branchId);

    const amount = Number(dto.amount ?? 0);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new BadRequestException('amount must be greater than 0');
    }

    const mapped = mapPaymentType(dto.paymentType, dto.exchangeRate);
    const transactionDate = dto.transactionDate ? new Date(dto.transactionDate) : new Date();
    if (Number.isNaN(transactionDate.getTime())) {
      throw new BadRequestException('transactionDate must be a valid date');
    }

    const inserted = await this.dataSource.manager.query<Array<{ id: number | string }>>(
      `
      INSERT INTO financial_transaction
        (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
         payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
         "isActive", "createdAt", "updatedAt")
      VALUES
        ($1, 'ADJUSTMENT', 'CREDIT', $2, $3, $4, $5,
         $6, $7, 'branch_payment', $7, $8, $9,
         true, NOW(), NOW())
      RETURNING id
      `,
      [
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
    const createdId = Number(inserted[0]?.id ?? 0);
    if (!createdId) throw new BadRequestException("To'lov yaratib bo'lmadi");

    return {
      id: createdId,
      branchId,
      branchName: branch.name,
      paymentType: dto.paymentType,
      amount,
      transactionDate: transactionDate.toISOString(),
      notes: dto.notes?.trim() || null,
    };
  }

  async getBalance(branchId: number): Promise<BranchBalanceResponseDto> {
    if (!Number.isInteger(branchId) || branchId <= 0) {
      throw new BadRequestException('branchId must be a positive integer');
    }
    const branch = await this.branchRepo.findOne({ where: { id: branchId, isActive: true } });
    if (!branch) throw new NotFoundException('Fillial topilmadi');

    const accountId = await ensureBranchFinancialAccountId(this.dataSource, branchId);

    const rows = await this.dataSource.manager.query<
      Array<{ currency: string; debit: string | number; credit: string | number }>
    >(
      `
      SELECT
        ft.currency,
        COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS debit,
        COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS credit
      FROM financial_transaction ft
      WHERE ft."isActive" = true
        AND ft.financial_account_id = $1
      GROUP BY ft.currency
      `,
      [accountId],
    );

    const byCurrency = new Map<string, { debit: number; credit: number }>();
    for (const row of rows) {
      byCurrency.set(String(row.currency).toUpperCase(), {
        debit: Number(row.debit ?? 0),
        credit: Number(row.credit ?? 0),
      });
    }

    return {
      accountId,
      rows: (['UZS', 'USD', 'CARD'] as const).map((currency) => {
        const item = byCurrency.get(currency) ?? { debit: 0, credit: 0 };
        return {
          currency,
          debit: item.debit,
          credit: item.credit,
          balance: Number((item.debit - item.credit).toFixed(2)),
        };
      }),
    };
  }
}
