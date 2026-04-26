import { readJson, toArray, workersApiBase } from './system-access.http';
import type {
  AdvancePayment,
  AdvancePaymentSummary,
  EmployeeSalaryCycle,
  SalaryPayment,
  SalaryPaymentType,
} from './system-access.types';

export async function createSalaryPayment(payload: {
  paymentDate?: string;
  paidByUser?: string;
  rows: Array<{
    employeeId: number;
    paymentType: SalaryPaymentType;
    monthlySalary?: number;
    amount: number;
  }>;
}): Promise<SalaryPayment | null> {
  const response = await fetch(`${workersApiBase()}/salary-payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;
  const data = await readJson(response);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  return data as SalaryPayment;
}

export async function fetchSalaryPayments(): Promise<SalaryPayment[]> {
  const response = await fetch(
    `${workersApiBase()}/salary-payments?page=1&take=200`,
    {
      credentials: 'include',
    },
  );
  if (!response.ok) return [];
  return toArray<SalaryPayment>(await readJson(response));
}

export async function fetchAdvancePaymentSummary(
  employeeId: number,
  at?: string,
): Promise<AdvancePaymentSummary | null> {
  const params = new URLSearchParams();
  if (at) params.set('at', at);
  const query = params.toString();
  const response = await fetch(
    `${workersApiBase()}/advance-payments/employee/${employeeId}/summary${query ? `?${query}` : ''}`,
    { credentials: 'include' },
  );
  if (!response.ok) return null;
  const data = await readJson(response);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  return data as AdvancePaymentSummary;
}

export async function createAdvancePayment(payload: {
  employeeId: number;
  amount: number;
  entryType?: 'advance' | 'salary';
  paymentType?: SalaryPaymentType;
  paymentDate?: string;
  paidByUser?: string;
  note?: string;
}): Promise<AdvancePayment | null> {
  const response = await fetch(`${workersApiBase()}/advance-payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;
  const data = await readJson(response);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  return data as AdvancePayment;
}

export async function updateAdvancePayment(
  paymentId: number,
  payload: {
    employeeId: number;
    amount: number;
    entryType?: 'advance' | 'salary';
    paymentType?: SalaryPaymentType;
    paymentDate?: string;
    paidByUser?: string;
    note?: string;
  },
): Promise<AdvancePayment | null> {
  const response = await fetch(`${workersApiBase()}/advance-payments/${paymentId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;
  const data = await readJson(response);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  return data as AdvancePayment;
}

export async function fetchAdvancePayments(): Promise<AdvancePayment[]> {
  const response = await fetch(
    `${workersApiBase()}/advance-payments?page=1&take=200`,
    {
      credentials: 'include',
    },
  );
  if (!response.ok) return [];
  return toArray<AdvancePayment>(await readJson(response));
}

export async function deleteAdvancePayment(
  paymentId: number,
): Promise<{ success: boolean; message?: string }> {
  const response = await fetch(`${workersApiBase()}/advance-payments/${paymentId}`, {
    method: 'DELETE',
    credentials: 'include',
  }).catch(() => null);

  if (!response) {
    return { success: false, message: "To'lovni o'chirishda xatolik yuz berdi" };
  }

  if (response.ok) {
    return { success: true };
  }

  const data = await readJson(response);
  const message =
    data && typeof data === 'object' && 'message' in data
      ? String(data.message)
      : "To'lovni o'chirishda xatolik yuz berdi";
  return { success: false, message };
}

export async function fetchEmployeeSalaryCycles(
  employeeId: number,
): Promise<EmployeeSalaryCycle[]> {
  const response = await fetch(
    `${workersApiBase()}/advance-payments/employee/${employeeId}/cycles`,
    { credentials: 'include' },
  );
  if (!response.ok) return [];
  return toArray<EmployeeSalaryCycle>(await readJson(response));
}
