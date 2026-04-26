import type { SystemUserCreateFormValues } from '../types';

export const userCreateSectionCardStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
} as const;

export function validateUserCreateForm(
  values: SystemUserCreateFormValues,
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

export function buildCreateUserPayload(values: SystemUserCreateFormValues): {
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
  const username = values.username.trim();
  const password = values.password.trim();
  const email = values.email.trim();
  const roleId = Number(values.roleId);
  const monthlySalaryValue =
    typeof values.monthlySalary === 'number' && Number.isFinite(values.monthlySalary)
      ? values.monthlySalary
      : undefined;

  return {
    username: username || undefined,
    password: password || undefined,
    roleId: roleId > 0 ? roleId : undefined,
    name: name || undefined,
    surname: surname || undefined,
    phoneNumber: phonePayload || undefined,
    email: email || undefined,
    address: address || undefined,
    monthlySalary: monthlySalaryValue,
    arrivalTime: values.arrivalTime || undefined,
    departureTime: values.departureTime || undefined,
  };
}

