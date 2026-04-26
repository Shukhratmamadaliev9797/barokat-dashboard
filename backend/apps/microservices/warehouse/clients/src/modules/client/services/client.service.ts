import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { FinancialAccountBalanceDto } from '../../financial-account/dto/financial-account-balance.dto';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { ReconciliationResponseDto } from '../../financial-transaction/dto/reconciliation-response.dto';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CreateClientDto } from '../dto/create-client.dto';
import { UpdateClientDto } from '../dto/update-client.dto';
import { Client } from '../entities/client.entity';
import {
  getOrEnsureFinancialAccountId,
  getRequiredActiveClient,
} from './client/client-account.helper';
import { attachBalances } from './client/client-balance.helper';
import {
  createClient,
  softDeleteClient,
  updateClient,
} from './client/client-crud.helper';
import {
  collectClientReferences,
  countClientSaleDocuments,
  getPositiveClientBalances,
} from './client/client-hard-delete.helper';
import {
  ClientHardDeleteReference,
  ClientPositiveBalance,
} from './client/client.types';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly repo: Repository<Client>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  async findAll(): Promise<Client[]> {
    const items = await this.repo.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
    await attachBalances(this.repo, items);
    return items;
  }

  async findOne(id: number): Promise<Client | null> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (item) await attachBalances(this.repo, [item]);
    return item;
  }

  async create(dto: CreateClientDto): Promise<Client> {
    return createClient(this.repo, this.financialAccountService, dto);
  }

  async update(id: number, dto: UpdateClientDto): Promise<Client> {
    return updateClient(this.repo, id, dto);
  }

  async remove(id: number): Promise<void> {
    await softDeleteClient(this.repo, id);
  }

  async hardDeleteCheck(id: number): Promise<{
    canDelete: boolean;
    references: ClientHardDeleteReference[];
    saleDocumentsCount: number;
    positiveBalances: ClientPositiveBalance[];
    reasons: string[];
  }> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Klient topilmadi');

    const references = await collectClientReferences(this.dataSource, id);
    const saleDocumentsCount = await countClientSaleDocuments(this.repo, id);
    const positiveBalances = await getPositiveClientBalances(this.repo, id);

    const reasons: string[] = [];
    if (references.length > 0) {
      const text = references
        .map((row) => `${row.table} (${row.count})`)
        .join(', ');
      reasons.push(`Klientga bog'langan ma'lumotlar bor: ${text}.`);
    }
    if (saleDocumentsCount > 0) {
      reasons.push(
        `Klientga bog'langan ${saleDocumentsCount} ta faol savdo hujjati mavjud.`,
      );
    }
    if (positiveBalances.length > 0) {
      const balanceText = positiveBalances
        .map((row) => `${row.currency}=${row.balance.toFixed(2)}`)
        .join(', ');
      reasons.push(`Klient hisobida noldan katta balans bor: ${balanceText}.`);
    }

    return {
      canDelete: reasons.length === 0,
      references,
      saleDocumentsCount,
      positiveBalances,
      reasons,
    };
  }

  async hardDelete(id: number): Promise<void> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Klient topilmadi');

    const check = await this.hardDeleteCheck(id);
    if (!check.canDelete) {
      throw new BadRequestException({
        message: "Klientni o'chirib bo'lmaydi",
        reasons: check.reasons,
      });
    }

    await this.repo.manager.query('DELETE FROM client WHERE id = $1', [id]);
  }

  async getBalanceByClientId(id: number): Promise<FinancialAccountBalanceDto> {
    const client = await getRequiredActiveClient(this.repo, id);
    const financialAccountId = await getOrEnsureFinancialAccountId(
      this.repo,
      this.financialAccountService,
      client,
    );
    return this.financialAccountService.getBalance(financialAccountId);
  }

  async getReconciliationByClientId(
    id: number,
    dateFrom?: string,
    dateTo?: string,
  ): Promise<ReconciliationResponseDto> {
    const client = await getRequiredActiveClient(this.repo, id);
    const financialAccountId = await getOrEnsureFinancialAccountId(
      this.repo,
      this.financialAccountService,
      client,
    );
    return this.financialTransactionService.getReconciliation(
      financialAccountId,
      dateFrom,
      dateTo,
    );
  }
}
