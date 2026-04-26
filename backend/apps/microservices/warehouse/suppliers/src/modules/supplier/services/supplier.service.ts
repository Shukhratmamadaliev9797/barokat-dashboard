import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { FinancialAccountBalanceDto } from '../../financial-account/dto/financial-account-balance.dto';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { ReconciliationResponseDto } from '../../financial-transaction/dto/reconciliation-response.dto';
import { FinancialTransaction } from '../../financial-transaction/entities/financial-transaction.entity';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CreateSupplierPaymentDto } from '../dto/create-supplier-payment.dto';
import { CreateSupplierDto } from '../dto/create-supplier.dto';
import { UpdateSupplierPaymentDto } from '../dto/update-supplier-payment.dto';
import { SupplierPayment } from '../entities/supplier-payment.entity';
import { UpdateSupplierDto } from '../dto/update-supplier.dto';
import { Supplier } from '../entities/supplier.entity';
import {
  hardDeleteSupplier,
  hardDeleteSupplierCheck,
  type SupplierHardDeleteCheckResult,
} from './supplier-hard-delete.helper';
import {
  deleteSupplierPayment,
  updateSupplierPayment,
} from './supplier-payment-mutation.helper';
import {
  attachSupplierBalances,
  createSupplierPaymentEntry,
  generateSupplierPaymentDocumentNumber,
  getOrEnsureSupplierFinancialAccountId,
  getRequiredActiveSupplier,
} from './supplier-shared.helper';

@Injectable()
export class SupplierService {
  constructor(
    @InjectRepository(Supplier)
    private readonly repo: Repository<Supplier>,
    @InjectRepository(SupplierPayment)
    private readonly supplierPaymentRepo: Repository<SupplierPayment>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  async findAll(): Promise<Supplier[]> {
    const items = await this.repo.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
    await attachSupplierBalances({ items, manager: this.repo.manager });
    return items;
  }

  async findOne(
    id: number,
    options?: { includeInactive?: boolean },
  ): Promise<Supplier | null> {
    const item = await this.repo.findOne({
      where: options?.includeInactive ? { id } : { id, isActive: true },
    });
    if (item) {
      await attachSupplierBalances({ items: [item], manager: this.repo.manager });
    }
    return item;
  }

  async create(dto: CreateSupplierDto): Promise<Supplier> {
    const name = dto.name.trim();
    const exists = await this.repo.findOne({ where: { name, isActive: true } });
    if (exists) {
      throw new BadRequestException('Bunday ta`minotchi allaqachon mavjud');
    }

    const saved = await this.repo.save(
      this.repo.create({
        name,
        telephone: dto.telephone?.trim() || undefined,
        telephone2: dto.telephone2?.trim() || undefined,
        address: dto.address?.trim() || undefined,
        term: dto.term?.trim() || undefined,
      }),
    );
    await getOrEnsureSupplierFinancialAccountId({
      supplier: saved,
      supplierRepo: this.repo,
      financialAccountService: this.financialAccountService,
    });
    return saved;
  }

  async update(id: number, dto: UpdateSupplierDto): Promise<Supplier> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Ta`minotchi topilmadi');

    if (dto.name) {
      const name = dto.name.trim();
      const exists = await this.repo.findOne({ where: { name, isActive: true } });
      if (exists && exists.id !== id) {
        throw new BadRequestException('Bunday ta`minotchi allaqachon mavjud');
      }
      item.name = name;
    }

    if (dto.telephone !== undefined) item.telephone = dto.telephone?.trim() || undefined;
    if (dto.telephone2 !== undefined) item.telephone2 = dto.telephone2?.trim() || undefined;
    if (dto.address !== undefined) item.address = dto.address?.trim() || undefined;
    if (dto.term !== undefined) item.term = dto.term?.trim() || undefined;

    return this.repo.save(item);
  }

  async remove(id: number): Promise<void> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Ta`minotchi topilmadi');
    item.isActive = false;
    item.deletedAt = new Date();
    await this.repo.save(item);
  }

  async hardDeleteCheck(id: number): Promise<SupplierHardDeleteCheckResult> {
    return hardDeleteSupplierCheck({
      id,
      supplierRepo: this.repo,
      dataSource: this.dataSource,
      manager: this.repo.manager,
    });
  }

  async hardDelete(id: number): Promise<void> {
    await hardDeleteSupplier({
      id,
      supplierRepo: this.repo,
      dataSource: this.dataSource,
      manager: this.repo.manager,
    });
  }

  async getBalanceBySupplierId(id: number): Promise<FinancialAccountBalanceDto> {
    const supplier = await getRequiredActiveSupplier({ id, manager: this.repo.manager });
    const financialAccountId = await getOrEnsureSupplierFinancialAccountId({
      supplier,
      supplierRepo: this.repo,
      financialAccountService: this.financialAccountService,
    });
    return this.financialAccountService.getBalance(financialAccountId);
  }

  async getReconciliationBySupplierId(
    id: number,
    dateFrom?: string,
    dateTo?: string,
  ): Promise<ReconciliationResponseDto> {
    const supplier = await getRequiredActiveSupplier({ id, manager: this.repo.manager });
    const financialAccountId = await getOrEnsureSupplierFinancialAccountId({
      supplier,
      supplierRepo: this.repo,
      financialAccountService: this.financialAccountService,
    });
    return this.financialTransactionService.getReconciliation(financialAccountId, dateFrom, dateTo);
  }

  async createPayment(id: number, dto: CreateSupplierPaymentDto): Promise<FinancialTransaction> {
    return this.repo.manager.transaction(async (manager) => {
      const supplier = await getRequiredActiveSupplier({ id, manager });
      const payment = await createSupplierPaymentEntry({
        supplier,
        dto,
        supplierRepo: this.repo,
        financialAccountService: this.financialAccountService,
        financialTransactionService: this.financialTransactionService,
        qr: manager.queryRunner ?? undefined,
      });

      const supplierPaymentRepo = manager.getRepository(SupplierPayment);
      const documentNumber =
        await generateSupplierPaymentDocumentNumber(supplierPaymentRepo);
      await supplierPaymentRepo.save(
        supplierPaymentRepo.create({
          documentNumber,
          supplierId: supplier.id,
          financialTransactionId: payment.id,
          direction: payment.direction,
          amount: payment.amount,
          currency: payment.currency,
          exchangeRate: payment.exchangeRate,
          paymentMethod: payment.paymentMethod,
          paymentDate: payment.transactionDate,
          transactionDate: payment.transactionDate,
          notes: payment.notes,
        }),
      );

      return payment;
    });
  }

  async listPayments(query?: {
    page?: number;
    limit?: number;
    supplierId?: number;
    direction?: 'DEBIT' | 'CREDIT';
  }): Promise<{
    count: number;
    results: Array<{
      id: number;
      documentNumber: string;
      supplierId: number;
      supplierName: string | null;
      direction: 'DEBIT' | 'CREDIT';
      amount: number;
      currency: string;
      paymentMethod: string | null;
      referenceType: 'supplier_payment';
      transactionDate: Date;
      notes: string | null;
      createdAt: Date;
    }>;
    totalPages: number;
    page: number;
    limit: number;
  }> {
    const page = Math.max(1, Number(query?.page ?? 1));
    const limit = Math.min(200, Math.max(1, Number(query?.limit ?? 200)));
    const skip = (page - 1) * limit;
    const whereClauses = [
      `sp."isActive" = true`,
    ];
    const params: Array<string | number> = [];

    if (query?.supplierId && Number.isInteger(query.supplierId) && query.supplierId > 0) {
      params.push(query.supplierId);
      whereClauses.push(`sp.supplier_id = $${params.length}`);
    }
    if (query?.direction === 'DEBIT' || query?.direction === 'CREDIT') {
      params.push(query.direction);
      whereClauses.push(`sp.direction = $${params.length}`);
    }

    const whereSql = whereClauses.join(' AND ');
    const countRows = (await this.repo.manager.query(
      `
        SELECT COUNT(*)::int AS count
        FROM supplier_payment sp
        WHERE ${whereSql}
      `,
      params,
    ));
    const count = Number(countRows[0]?.count ?? 0);

    const pagedParams = [...params, limit, skip];
    const rows = (await this.repo.manager.query(
      `
        SELECT
          sp.id AS id,
          sp.document_number AS "documentNumber",
          sp.supplier_id AS "supplierId",
          s.name AS "supplierName",
          sp.direction AS direction,
          sp.amount AS amount,
          sp.currency AS currency,
          sp.payment_method AS "paymentMethod",
          sp.transaction_date AS "transactionDate",
          sp.notes AS notes,
          sp."createdAt" AS "createdAt"
        FROM supplier_payment sp
        LEFT JOIN supplier s
          ON s.id = sp.supplier_id
         AND s."isActive" = true
        WHERE ${whereSql}
        ORDER BY sp.transaction_date DESC, sp.id DESC
        LIMIT $${pagedParams.length - 1}
        OFFSET $${pagedParams.length}
      `,
      pagedParams,
    ));

    const results = rows.map((row: Record<string, unknown>) => ({
      id: Number(row.id ?? 0),
      documentNumber: String(row.documentNumber ?? '').trim(),
      supplierId: Number(row.supplierId ?? 0),
      supplierName: row.supplierName ? String(row.supplierName) : null,
      direction: (String(row.direction) === 'DEBIT' ? 'DEBIT' : 'CREDIT'),
      amount: Number(row.amount ?? 0),
      currency: String(row.currency ?? 'UZS'),
      paymentMethod: row.paymentMethod ? String(row.paymentMethod) : null,
      referenceType: 'supplier_payment' as const,
      transactionDate: new Date(String(row.transactionDate)),
      notes: row.notes ? String(row.notes) : null,
      createdAt: new Date(String(row.createdAt)),
    }));

    return {
      count,
      results,
      totalPages: Math.ceil(count / limit) || 1,
      page,
      limit,
    };
  }

  async updatePayment(
    paymentId: number,
    dto: UpdateSupplierPaymentDto,
  ): Promise<FinancialTransaction> {
    return updateSupplierPayment({
      paymentId,
      dto,
      manager: this.repo.manager,
      financialAccountService: this.financialAccountService,
      getRequiredActiveSupplier: async (id, manager) =>
        getRequiredActiveSupplier({ id, manager }),
      createSupplierPaymentEntry: async (supplier, payload, qr) =>
        createSupplierPaymentEntry({
          supplier,
          dto: payload,
          supplierRepo: this.repo,
          financialAccountService: this.financialAccountService,
          financialTransactionService: this.financialTransactionService,
          qr,
        }),
      supplierPaymentRepo: this.supplierPaymentRepo,
    });
  }

  async deletePayment(paymentId: number): Promise<void> {
    await deleteSupplierPayment({
      paymentId,
      manager: this.repo.manager,
      financialAccountService: this.financialAccountService,
      supplierPaymentRepo: this.supplierPaymentRepo,
    });
  }
}
