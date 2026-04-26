import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { FinancialAccountService } from '../../../financial-account/services/financial-account.service';
import { Client } from '../../entities/client.entity';

export async function getRequiredActiveClient(
  repo: Repository<Client>,
  id: number,
): Promise<Client> {
  const item = await repo.findOne({ where: { id, isActive: true } });
  if (!item) throw new NotFoundException('Klient topilmadi');
  return item;
}

export async function getOrEnsureFinancialAccountId(
  repo: Repository<Client>,
  financialAccountService: FinancialAccountService,
  client: Client,
): Promise<number> {
  if (client.financialAccountId && client.financialAccountId > 0) {
    return client.financialAccountId;
  }

  const account = await financialAccountService.findOrCreate(
    'customer',
    client.id,
  );
  client.financialAccountId = account.id;
  await repo.save(client);
  return account.id;
}

export async function ensureFinancialAccountLink(
  repo: Repository<Client>,
  financialAccountService: FinancialAccountService,
  client: Client,
): Promise<void> {
  await getOrEnsureFinancialAccountId(repo, financialAccountService, client);
}
