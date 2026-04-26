import { BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import {
  ONLINE_CLIENT_PRICE_TYPES,
  OnlineClient,
  type OnlineClientPriceType,
} from '../entities/online-client.entity';

export type OnlineClientIdentityInput = {
  telephone?: string;
  email?: string;
  google?: string;
};

export async function ensureTelephoneAvailable(
  repo: Repository<OnlineClient>,
  telephone: string,
): Promise<void> {
  const existing = await repo.findOne({
    where: { telephone, isActive: true },
  });
  if (existing) {
    throw new BadRequestException(
      'Bunday telefon raqamli online klient allaqachon mavjud',
    );
  }
}

export function normalizeTelephone(value: string): string {
  const normalized = value.replace(/\s+/g, '').trim();
  if (!normalized) {
    throw new BadRequestException('Telefon raqam kiritilishi shart');
  }
  return normalized;
}

export function normalizeCustomerName(value: string): string {
  const normalized = value.trim();
  if (!normalized) {
    throw new BadRequestException('Xaridor ismi kiritilishi shart');
  }
  return normalized;
}

export function normalizePriceType(value?: string): OnlineClientPriceType {
  const normalized = (value ?? 'chakana').trim().toLowerCase();
  if ((ONLINE_CLIENT_PRICE_TYPES as readonly string[]).includes(normalized)) {
    return normalized as OnlineClientPriceType;
  }
  throw new BadRequestException(
    `Narx turi noto'g'ri. Ruxsat: ${ONLINE_CLIENT_PRICE_TYPES.join(', ')}`,
  );
}

export function normalizeOptional(value?: string | null): string | undefined {
  const normalized = value?.trim();
  return normalized ? normalized : undefined;
}

export function normalizeEmail(value?: string | null): string | undefined {
  const normalized = value?.trim().toLowerCase();
  return normalized ? normalized : undefined;
}

export function normalizeDate(value?: string | null): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new BadRequestException('Sana formati noto`g`ri');
  }
  return parsed;
}

export function resolveIdentityKey(input: OnlineClientIdentityInput): string {
  const telephone = input.telephone
    ? normalizeTelephone(input.telephone)
    : undefined;
  if (telephone) return `phone:${telephone}`;

  const email = normalizeEmail(input.email) || normalizeEmail(input.google);
  if (!email) {
    throw new BadRequestException(
      'Kamida bitta identifikator yuboring: telephone yoki email/google',
    );
  }

  return `email:${email}`;
}

export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function maskDestination(
  value: string,
  channel: 'phone' | 'email',
): string {
  const normalized = value.trim();
  if (!normalized) return '';

  if (channel === 'phone') {
    const digits = normalized.replace(/\D/g, '');
    if (digits.length < 4) return normalized;
    return `+${digits.slice(0, 3)} ******${digits.slice(-3)}`;
  }

  const [name, domain = ''] = normalized.split('@');
  if (!name) return normalized;
  const maskedName =
    name.length <= 2 ? `${name[0]}*` : `${name.slice(0, 2)}***`;
  return `${maskedName}@${domain}`;
}
