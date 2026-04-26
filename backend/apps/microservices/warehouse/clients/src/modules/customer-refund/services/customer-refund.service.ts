import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from '../../client/entities/client.entity';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CreateCustomerRefundDto } from '../dto/create-customer-refund.dto';
import { CustomerRefundQueryDto } from '../dto/customer-refund-query.dto';
import { CustomerRefundListResponseDto } from '../dto/customer-refund-response.dto';
import { UpdateCustomerRefundDto } from '../dto/update-customer-refund.dto';
import { CustomerRefund } from '../entities/customer-refund.entity';
import {
  postRefundFinancialTransaction,
  removeFinancialTransactionsByRefundReference,
} from './customer-refund/customer-refund-financial.helper';
import {
  findAllCustomerRefunds,
  findOneCustomerRefund,
} from './customer-refund/customer-refund-list.helper';
import {
  applyCreateDtoToEntity,
  applyUpdateDtoToEntity,
  generateRefundDocumentNumber,
  getRequiredActiveClient,
  validateAmounts,
  validatePaymentType,
} from './customer-refund/customer-refund-write.helper';

@Injectable()
export class CustomerRefundService {
  constructor(
    @InjectRepository(CustomerRefund)
    private readonly repo: Repository<CustomerRefund>,
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
  ) {}

  async findAll(
    query: CustomerRefundQueryDto,
  ): Promise<CustomerRefundListResponseDto> {
    return findAllCustomerRefunds(this.repo, this.clientRepo, query);
  }

  async findOne(id: number): Promise<CustomerRefund & { clientName?: string }> {
    const item = await findOneCustomerRefund(this.repo, this.clientRepo, id);
    if (!item)
      throw new NotFoundException("Xaridor qo'shimcha to'lovi topilmadi");
    return item;
  }

  async create(
    dto: CreateCustomerRefundDto,
  ): Promise<CustomerRefund & { clientName?: string }> {
    validatePaymentType(dto.paymentType);
    const client = await getRequiredActiveClient(this.clientRepo, dto.clientId);
    const amounts = validateAmounts(
      dto.customerAmount,
      dto.cashAmount ?? dto.customerAmount,
    );
    const documentNumber = await generateRefundDocumentNumber(this.repo);

    const saved = await this.repo.save(
      this.repo.create(applyCreateDtoToEntity(dto, documentNumber, amounts)),
    );

    await postRefundFinancialTransaction({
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
    dto: UpdateCustomerRefundDto,
  ): Promise<CustomerRefund & { clientName?: string }> {
    const affectedAccountIds = new Set<number>();

    const saved = await this.repo.manager.transaction(async (manager) => {
      const targetRepo = manager.getRepository(CustomerRefund);
      const item = await targetRepo
        .createQueryBuilder('d')
        .where('d.id = :id', { id })
        .andWhere('d."isActive" = true')
        .setLock('pessimistic_write')
        .getOne();
      if (!item)
        throw new NotFoundException("Xaridor qo'shimcha to'lovi topilmadi");

      if (dto.paymentType !== undefined) validatePaymentType(dto.paymentType);

      const client = await manager.getRepository(Client).findOne({
        where: { id: Number(dto.clientId ?? item.clientId), isActive: true },
      });
      if (!client) throw new NotFoundException('Xaridor topilmadi');

      const amounts = validateAmounts(
        dto.customerAmount ?? item.customerAmount,
        dto.cashAmount ??
          item.cashAmount ??
          dto.customerAmount ??
          item.customerAmount,
      );
      applyUpdateDtoToEntity(item, dto, amounts);

      const removed = await removeFinancialTransactionsByRefundReference(
        manager,
        item.id,
      );
      removed.forEach((accountId) => affectedAccountIds.add(accountId));

      const updated = await targetRepo.save(item);
      await postRefundFinancialTransaction(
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
      const targetRepo = manager.getRepository(CustomerRefund);
      const item = await targetRepo
        .createQueryBuilder('d')
        .where('d.id = :id', { id })
        .andWhere('d."isActive" = true')
        .setLock('pessimistic_write')
        .getOne();
      if (!item)
        throw new NotFoundException("Xaridor qo'shimcha to'lovi topilmadi");

      const removed = await removeFinancialTransactionsByRefundReference(
        manager,
        item.id,
      );
      removed.forEach((accountId) => affectedAccountIds.add(accountId));

      await targetRepo
        .createQueryBuilder()
        .delete()
        .from(CustomerRefund)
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
