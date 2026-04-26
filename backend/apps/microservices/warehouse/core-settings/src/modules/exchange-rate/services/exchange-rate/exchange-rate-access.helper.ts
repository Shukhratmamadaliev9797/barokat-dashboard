import { ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export function assertExchangeRateEditorAllowed(
  configService: ConfigService,
  input: {
    userId: string;
    username?: string;
    roleName?: string;
  },
): void {
  const roleName = String(input.roleName ?? '')
    .trim()
    .toLowerCase();
  if (roleName === 'super_admin') return;

  const rawIds =
    configService.get<string>('CORE_SETTINGS_RATE_EDITOR_USER_IDS') ?? '';
  const allowedIds = rawIds
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const rawUsernames =
    configService.get<string>('CORE_SETTINGS_RATE_EDITOR_USERNAMES') ?? '';
  const allowedUsernames = rawUsernames
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  const normalizedUsername = String(input.username ?? '')
    .trim()
    .toLowerCase();

  if (allowedIds.includes(input.userId)) return;
  if (normalizedUsername && allowedUsernames.includes(normalizedUsername))
    return;

  const hasExplicitAllowlist =
    allowedIds.length > 0 || allowedUsernames.length > 0;
  const isProd =
    (configService.get<string>('NODE_ENV') ?? 'development') === 'production';
  if (!hasExplicitAllowlist && !isProd) return;

  throw new ForbiddenException('You are not allowed to update exchange rates');
}
