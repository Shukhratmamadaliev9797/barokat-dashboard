import type { SystemUser } from '../../../services/system-access.api';
import type { SystemUserEditFormValues } from '../types';

export const userEditSectionCardStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
} as const;

export function mapUserToEditFormValues(user: SystemUser): SystemUserEditFormValues {
  const salaryValue = Number(user.monthlySalary ?? user.salary ?? 0);

  return {
    name: user.name ?? '',
    surname: user.surname ?? '',
    phoneNumber: user.phoneNumber ?? '',
    email: user.email ?? '',
    address: user.address ?? '',
    monthlySalary: Number.isFinite(salaryValue) && salaryValue > 0 ? salaryValue : '',
    arrivalTime: user.arrivalTime ?? '',
    departureTime: user.departureTime ?? '',
    username: user.username ?? '',
    password: '',
    roleId: user.role?.id ? String(user.role.id) : '',
  };
}

export function validateUserEditForm(
  values: SystemUserEditFormValues,
): string | null {
  const name = values.name.trim();
  if (!name) return 'Ism majburiy';

  const surname = values.surname.trim();
  if (!surname) return 'Familiya majburiy';

  const phonePayload = values.phoneNumber?.trim() ?? '';
  if (!phonePayload) return 'Telefon raqami majburiy';

  const address = values.address.trim();
  if (!address) return 'Manzil majburiy';

  const monthlySalaryValue =
    typeof values.monthlySalary === 'number' && Number.isFinite(values.monthlySalary)
      ? values.monthlySalary
      : undefined;
  if (!monthlySalaryValue || monthlySalaryValue <= 0) {
    return 'Oylik majburiy';
  }

  return null;
}

export function buildUpdateUserPayload(values: SystemUserEditFormValues): {
  username?: string;
  password?: string;
  roleId?: number;
  name?: string;
  surname?: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  monthlySalary?: number;
  arrivalTime?: string;
  departureTime?: string;
} {
  const name = values.name.trim();
  const surname = values.surname.trim();
  const phonePayload = values.phoneNumber?.trim() ?? '';
  const address = values.address.trim();
  const monthlySalaryValue =
    typeof values.monthlySalary === 'number' && Number.isFinite(values.monthlySalary)
      ? values.monthlySalary
      : undefined;

  return {
    username: values.username.trim() || undefined,
    name: name || undefined,
    surname: surname || undefined,
    phoneNumber: phonePayload || undefined,
    email: values.email.trim() || undefined,
    address: address || undefined,
    monthlySalary: monthlySalaryValue,
    arrivalTime: values.arrivalTime || undefined,
    departureTime: values.departureTime || undefined,
    password: values.password.trim() || undefined,
    roleId: values.roleId ? Number(values.roleId) : undefined,
  };
}

