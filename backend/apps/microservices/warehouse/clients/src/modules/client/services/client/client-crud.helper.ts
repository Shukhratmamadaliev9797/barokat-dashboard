import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { FinancialAccountService } from '../../../financial-account/services/financial-account.service';
import { CreateClientDto } from '../../dto/create-client.dto';
import { UpdateClientDto } from '../../dto/update-client.dto';
import { Client } from '../../entities/client.entity';
import { ensureFinancialAccountLink } from './client-account.helper';

async function ensureUniqueClientName(
  repo: Repository<Client>,
  name: string,
  surname: string,
  idToIgnore?: number,
): Promise<void> {
  const exists = await repo.findOne({
    where: { name, surname, isActive: true },
  });
  if (exists && exists.id !== idToIgnore) {
    throw new BadRequestException('Bunday klient allaqachon mavjud');
  }
}

export async function createClient(
  repo: Repository<Client>,
  financialAccountService: FinancialAccountService,
  dto: CreateClientDto,
): Promise<Client> {
  const name = dto.name.trim();
  const surname = dto.surname.trim();
  await ensureUniqueClientName(repo, name, surname);

  const saved = await repo.save(
    repo.create({
      name,
      surname,
      telephone: dto.telephone?.trim() || undefined,
      telephone2: dto.telephone2?.trim() || undefined,
      address: dto.address?.trim() || undefined,
      term: dto.term?.trim() || undefined,
      assignedUserId: dto.assignedUserId,
    }),
  );

  await ensureFinancialAccountLink(repo, financialAccountService, saved);
  return saved;
}

export async function updateClient(
  repo: Repository<Client>,
  id: number,
  dto: UpdateClientDto,
): Promise<Client> {
  const item = await repo.findOne({ where: { id, isActive: true } });
  if (!item) throw new NotFoundException('Klient topilmadi');

  if (dto.name) {
    const name = dto.name.trim();
    const surname = (dto.surname ?? item.surname).trim();
    await ensureUniqueClientName(repo, name, surname, id);
    item.name = name;
  }

  if (dto.surname) {
    const surname = dto.surname.trim();
    const name = item.name.trim();
    await ensureUniqueClientName(repo, name, surname, id);
    item.surname = surname;
  }

  if (dto.telephone !== undefined)
    item.telephone = dto.telephone?.trim() || undefined;
  if (dto.telephone2 !== undefined)
    item.telephone2 = dto.telephone2?.trim() || undefined;
  if (dto.address !== undefined)
    item.address = dto.address?.trim() || undefined;
  if (dto.term !== undefined) item.term = dto.term?.trim() || undefined;
  if (dto.assignedUserId !== undefined)
    item.assignedUserId = dto.assignedUserId;

  return repo.save(item);
}

export async function softDeleteClient(
  repo: Repository<Client>,
  id: number,
): Promise<void> {
  const item = await repo.findOne({ where: { id, isActive: true } });
  if (!item) throw new NotFoundException('Klient topilmadi');
  item.isActive = false;
  item.deletedAt = new Date();
  await repo.save(item);
}
