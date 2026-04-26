import type { SystemUser } from '../../services/system-access.api';
import type { UserDetailsWorkTimeType } from '../types';

export function resolveUserFullName(user: SystemUser | null): string {
  if (!user) return '-';
  return [user.name, user.surname].filter(Boolean).join(' ').trim() || user.username || '-';
}

export function resolveSalary(user: SystemUser | null): string {
  if (!user) return '-';
  const candidate = user as unknown as {
    monthlySalary?: number | string;
    salary?: number | string;
  };
  const raw = candidate.monthlySalary ?? candidate.salary;
  if (raw === undefined || raw === null || raw === '') return '-';
  const num = Number(raw);
  if (!Number.isFinite(num)) return String(raw);
  return `${num.toLocaleString('ru-RU')} UZS`;
}

export function resolveWorkTime(
  user: SystemUser | null,
  type: UserDetailsWorkTimeType,
): string {
  if (!user) return '-';
  const candidate = user as unknown as {
    arrivalTime?: string;
    departureTime?: string;
    workStartTime?: string;
    workEndTime?: string;
    startTime?: string;
    endTime?: string;
  };
  const raw =
    type === 'start'
      ? (candidate.arrivalTime ?? candidate.workStartTime ?? candidate.startTime)
      : (candidate.departureTime ?? candidate.workEndTime ?? candidate.endTime);
  return raw || '-';
}

