import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Brackets, Repository } from 'typeorm';
import { CreateOnlineClientDto } from '../dto/create-online-client.dto';
import { RegisterOnlineClientDto } from '../dto/register-online-client.dto';
import { ResolveOnlineClientDto } from '../dto/resolve-online-client.dto';
import { UpdateOnlineClientDto } from '../dto/update-online-client.dto';
import { OnlineClient } from '../entities/online-client.entity';
import {
  ensureTelephoneAvailable,
  normalizeCustomerName,
  normalizeDate,
  normalizeEmail,
  normalizeOptional,
  normalizePriceType,
  normalizeTelephone,
} from './online-client.service-normalization.helper';

export async function findAllOnlineClients(
  repo: Repository<OnlineClient>,
): Promise<OnlineClient[]> {
  return repo.find({
    where: { isActive: true },
    order: { createdAt: 'DESC' },
  });
}

export async function findOneOnlineClient(
  repo: Repository<OnlineClient>,
  id: number,
): Promise<OnlineClient | null> {
  return repo.findOne({ where: { id, isActive: true } });
}

export async function createOnlineClient(
  repo: Repository<OnlineClient>,
  dto: CreateOnlineClientDto,
): Promise<OnlineClient> {
  const telephone = normalizeTelephone(dto.telephone);
  await ensureTelephoneAvailable(repo, telephone);

  const entity = repo.create({
    telephone,
    verificationCode: normalizeOptional(dto.verificationCode),
    customerName: normalizeCustomerName(dto.customerName),
    priceType: normalizePriceType(dto.priceType),
    district: normalizeOptional(dto.district),
    region: normalizeOptional(dto.region),
    googleToken: normalizeOptional(dto.googleToken),
    email: normalizeEmail(dto.email),
    google: normalizeOptional(dto.google),
    storeUser: dto.storeUser ?? false,
    isActive: dto.inactive ? false : true,
    registeredAt: normalizeDate(dto.registeredAt),
  });

  return repo.save(entity);
}

export async function registerOnlineClient(
  repo: Repository<OnlineClient>,
  dto: RegisterOnlineClientDto,
): Promise<OnlineClient> {
  const telephone = normalizeTelephone(dto.telephone);
  const existing = await repo.findOne({ where: { telephone, isActive: true } });

  if (existing) {
    const customerName = normalizeOptional(dto.customerName);
    if (customerName) existing.customerName = customerName;
    if (dto.verificationCode !== undefined) {
      existing.verificationCode = normalizeOptional(dto.verificationCode);
    }
    if (dto.priceType) existing.priceType = normalizePriceType(dto.priceType);
    if (dto.district !== undefined)
      existing.district = normalizeOptional(dto.district);
    if (dto.region !== undefined)
      existing.region = normalizeOptional(dto.region);
    if (dto.googleToken !== undefined) {
      existing.googleToken = normalizeOptional(dto.googleToken);
    }
    if (dto.email !== undefined) existing.email = normalizeEmail(dto.email);
    if (dto.google !== undefined)
      existing.google = normalizeOptional(dto.google);
    if (dto.storeUser !== undefined) existing.storeUser = dto.storeUser;
    return repo.save(existing);
  }

  const entity = repo.create({
    telephone,
    customerName: normalizeOptional(dto.customerName) ?? 'Online mijoz',
    verificationCode: normalizeOptional(dto.verificationCode),
    priceType: normalizePriceType(dto.priceType),
    district: normalizeOptional(dto.district),
    region: normalizeOptional(dto.region),
    googleToken: normalizeOptional(dto.googleToken),
    email: normalizeEmail(dto.email),
    google: normalizeOptional(dto.google),
    storeUser: dto.storeUser ?? false,
    isActive: true,
    registeredAt: new Date(),
  });

  return repo.save(entity);
}

export async function resolveOnlineClient(
  repo: Repository<OnlineClient>,
  dto: ResolveOnlineClientDto,
): Promise<OnlineClient | null> {
  const telephone = dto.telephone
    ? normalizeTelephone(dto.telephone)
    : undefined;
  const email = normalizeEmail(dto.email);
  const google = normalizeOptional(dto.google);

  if (!telephone && !email && !google) {
    throw new BadRequestException(
      'Kamida bitta identifikator yuboring: telephone yoki email/google',
    );
  }

  return repo
    .createQueryBuilder('onlineClient')
    .where('onlineClient.isActive = :isActive', { isActive: true })
    .andWhere(
      new Brackets((qb) => {
        if (telephone)
          qb.orWhere('onlineClient.telephone = :telephone', { telephone });
        if (email) qb.orWhere('onlineClient.email = :email', { email });
        if (google) qb.orWhere('onlineClient.google = :google', { google });
      }),
    )
    .orderBy('onlineClient.updatedAt', 'DESC')
    .addOrderBy('onlineClient.id', 'DESC')
    .limit(1)
    .getOne();
}

export async function updateOnlineClient(
  repo: Repository<OnlineClient>,
  id: number,
  dto: UpdateOnlineClientDto,
): Promise<OnlineClient> {
  const item = await repo.findOne({ where: { id, isActive: true } });
  if (!item) throw new NotFoundException('Online klient topilmadi');

  if (dto.telephone !== undefined) {
    const telephone = normalizeTelephone(dto.telephone);
    const existing = await repo.findOne({
      where: { telephone, isActive: true },
    });
    if (existing && existing.id !== id) {
      throw new BadRequestException(
        'Bunday telefon raqamli online klient allaqachon mavjud',
      );
    }
    item.telephone = telephone;
  }

  if (dto.verificationCode !== undefined)
    item.verificationCode = normalizeOptional(dto.verificationCode);
  if (dto.customerName !== undefined)
    item.customerName = normalizeCustomerName(dto.customerName);
  if (dto.priceType !== undefined)
    item.priceType = normalizePriceType(dto.priceType);
  if (dto.district !== undefined)
    item.district = normalizeOptional(dto.district);
  if (dto.region !== undefined) item.region = normalizeOptional(dto.region);
  if (dto.googleToken !== undefined)
    item.googleToken = normalizeOptional(dto.googleToken);
  if (dto.email !== undefined) item.email = normalizeEmail(dto.email);
  if (dto.google !== undefined) item.google = normalizeOptional(dto.google);
  if (dto.storeUser !== undefined) item.storeUser = dto.storeUser;
  if (dto.inactive !== undefined) item.isActive = !dto.inactive;
  if (dto.registeredAt !== undefined)
    item.registeredAt = normalizeDate(dto.registeredAt);

  return repo.save(item);
}

export async function removeOnlineClient(
  repo: Repository<OnlineClient>,
  id: number,
): Promise<void> {
  const item = await repo.findOne({ where: { id, isActive: true } });
  if (!item) throw new NotFoundException('Online klient topilmadi');
  item.isActive = false;
  item.deletedAt = new Date();
  await repo.save(item);
}
