import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from '../../client/entities/client.entity';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CreateCustomerPaymentDto } from '../dto/create-customer-payment.dto';
import { CustomerPaymentQueryDto } from '../dto/customer-payment-query.dto';
import { CustomerPaymentListResponseDto } from '../dto/customer-payment-response.dto';
import { UpdateCustomerPaymentDto } from '../dto/update-customer-payment.dto';
import { CustomerPayment } from '../entities/customer-payment.entity';
import {
  postCustomerPaymentFinancialTransaction,
  removeFinancialTransactionsByPaymentReference,
} from './customer-payment/customer-payment-financial.helper';
import {
  findAllCustomerPayments,
  findOneCustomerPayment,
} from './customer-payment/customer-payment-list.helper';
import {
  buildCustomerPaymentEntity,
  generateCustomerPaymentDocumentNumber,
  getRequiredCustomerClient,
  validateCustomerPaymentAmounts,
  validateCustomerPaymentType,
} from './customer-payment/customer-payment-write.helper';

@Injectable()
export class CustomerPaymentService {
  constructor(
    @InjectRepository(CustomerPayment)
    private readonly repo: Repository<CustomerPayment>,
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
  ) {}

  async findAll(
    query: CustomerPaymentQueryDto,
  ): Promise<CustomerPaymentListResponseDto> {
    return findAllCustomerPayments(this.repo, this.clientRepo, query);
  }

  async findOne(
    id: number,
  ): Promise<CustomerPayment & { clientName?: string }> {
    const item = await findOneCustomerPayment(this.repo, this.clientRepo, id);
    if (!item) throw new NotFoundException("Xaridor to'lovi topilmadi");
    return item;
  }

  async create(
    dto: CreateCustomerPaymentDto,
  ): Promise<CustomerPayment & { clientName?: string }> {
    validateCustomerPaymentType(dto.paymentType);
    const client = await getRequiredCustomerClient(
      this.clientRepo,
      dto.clientId,
    );
    const amounts = validateCustomerPaymentAmounts(
      dto.customerAmount,
      dto.cashAmount ?? dto.customerAmount,
    );
    const documentNumber = await generateCustomerPaymentDocumentNumber(
      this.repo,
    );

    const saved = await this.repo.save(
      this.repo.create(
        buildCustomerPaymentEntity(dto, documentNumber, amounts),
      ),
    );

    await postCustomerPaymentFinancialTransaction({
      item: saved,
      client,
      clientRepo: this.clientRepo,
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });

    return this.findOne(saved.id);
  }

  async update(
    id: number,
    dto: UpdateCustomerPaymentDto,
  ): Promise<CustomerPayment & { clientName?: string }> {
    const affectedAccountIds = new Set<number>();

    const saved = await this.repo.manager.transaction(async (manager) => {
      const targetRepo = manager.getRepository(CustomerPayment);
      const item = await targetRepo
        .createQueryBuilder('d')
        .where('d.id = :id', { id })
        .andWhere('d."isActive" = true')
        .setLock('pessimistic_write')
        .getOne();
      if (!item) throw new NotFoundException("Xaridor to'lovi topilmadi");

      if (dto.paymentType !== undefined) validateCustomerPaymentType(dto.paymentType);

      const client = await manager.getRepository(Client).findOne({
        where: { id: Number(dto.clientId ?? item.clientId), isActive: true },
      });
      if (!client) throw new NotFoundException('Xaridor topilmadi');

      const amounts = validateCustomerPaymentAmounts(
        dto.customerAmount ?? item.customerAmount,
        dto.cashAmount ??
          item.cashAmount ??
          dto.customerAmount ??
          item.customerAmount,
      );

      item.clientId = Number(dto.clientId ?? item.clientId);
      item.warehouseName = dto.warehouseName?.trim() || item.warehouseName;
      item.paymentType = dto.paymentType ?? item.paymentType;
      item.paymentDate = dto.paymentDate ? new Date(dto.paymentDate) : item.paymentDate;
      item.exchangeRate =
        dto.exchangeRate !== undefined
          ? String(dto.exchangeRate)
          : item.exchangeRate;
      item.customerAmount = String(amounts.customerAmount.toFixed(2));
      item.cashAmount = String(amounts.cashAmount.toFixed(2));
      item.notes = dto.notes !== undefined ? dto.notes?.trim() || undefined : item.notes;
      item.createdByUser =
        dto.createdByUser !== undefined
          ? dto.createdByUser?.trim() || undefined
          : item.createdByUser;

      const removed = await removeFinancialTransactionsByPaymentReference(
        manager,
        item.id,
      );
      removed.forEach((accountId) => affectedAccountIds.add(accountId));

      const updated = await targetRepo.save(item);
      await postCustomerPaymentFinancialTransaction(
        {
          item: updated,
          client,
          clientRepo: this.clientRepo,
          financialAccountService: this.financialAccountService,
          financialTransactionService: this.financialTransactionService,
        },
        manager,
      );
      return updated;
    });

    await Promise.all(
      Array.from(affectedAccountIds).map((accountId) =>
        this.financialAccountService.invalidateBalanceCache(accountId),
      ),
    );

    return this.findOne(saved.id);
  }

  async remove(id: number): Promise<void> {
    const affectedAccountIds = new Set<number>();

    await this.repo.manager.transaction(async (manager) => {
      const targetRepo = manager.getRepository(CustomerPayment);
      const item = await targetRepo
        .createQueryBuilder('d')
        .where('d.id = :id', { id })
        .andWhere('d."isActive" = true')
        .setLock('pessimistic_write')
        .getOne();
      if (!item) throw new NotFoundException("Xaridor to'lovi topilmadi");

      const removed = await removeFinancialTransactionsByPaymentReference(
        manager,
        item.id,
      );
      removed.forEach((accountId) => affectedAccountIds.add(accountId));

      await targetRepo
        .createQueryBuilder()
        .delete()
        .from(CustomerPayment)
        .where('id = :id', { id: item.id })
        .andWhere('"isActive" = true')
        .execute();
    });

    await Promise.all(
      Array.from(affectedAccountIds).map((accountId) =>
        this.financialAccountService.invalidateBalanceCache(accountId),
      ),
    );
  }
}
