import type {
  OnlineShopUserRow,
  UserFormState,
} from '../types/online-shop-users.types';

type BackendOnlineClient = {
  id: number;
  telephone?: string | null;
  customerName?: string | null;
  priceType?: 'chakana' | 'ulgurji' | string | null;
  district?: string | null;
  region?: string | null;
  email?: string | null;
  storeUser?: boolean | null;
  registeredAt?: string | null;
  createdAt?: string | null;
};

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

function mapClient(row: BackendOnlineClient): OnlineShopUserRow {
  const normalizedPriceType =
    row.priceType === 'ulgurji' ? 'ulgurji' : 'chakana';
  return {
    id: Number(row.id),
    code: String(row.id),
    name: row.customerName?.trim() || '-',
    phone: row.telephone?.trim() || '-',
    priceType: normalizedPriceType,
    district: row.district?.trim() || '-',
    region: row.region?.trim() || '-',
    email: row.email?.trim() || '-',
    storeUser: Boolean(row.storeUser),
    registeredAt: row.registeredAt || row.createdAt || new Date().toISOString(),
  };
}

function normalizePriceType(value: string): 'chakana' | 'ulgurji' {
  const normalized = value.trim().toLocaleLowerCase('uz-UZ');
  if (normalized === 'optom' || normalized === 'ulgurji') return 'ulgurji';
  return 'chakana';
}

function extractPayload<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object') return data as T;
  return payload as T;
}

export async function fetchOnlineShopUsers(): Promise<OnlineShopUserRow[]> {
  const response = await fetch(`${gatewayApiBase()}/online-clients`, {
    credentials: 'include',
  });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const payload = await response.json().catch(() => null);
  return toArray<BackendOnlineClient>(payload).map(mapClient);
}

export async function createOnlineShopUser(form: UserFormState): Promise<void> {
  const response = await fetch(`${gatewayApiBase()}/online-clients`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      telephone: form.phone.trim(),
      verificationCode: form.code.trim() || undefined,
      customerName: form.customerName.trim() || 'Yangi foydalanuvchi',
      priceType: normalizePriceType(form.priceType),
      district: form.district.trim() || undefined,
      region: form.region.trim() || undefined,
      googleToken: form.googleToken.trim() || undefined,
      email: form.email.trim() || undefined,
      google: form.google.trim() || undefined,
      storeUser: form.isShop,
      inactive: form.inactive,
      registeredAt: form.date ? new Date(form.date).toISOString() : undefined,
    }),
  });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}

export async function updateOnlineShopUserStore(
  id: number,
  storeUser: boolean,
): Promise<OnlineShopUserRow> {
  const priceType: 'chakana' | 'ulgurji' = storeUser ? 'ulgurji' : 'chakana';
  const response = await fetch(`${gatewayApiBase()}/online-clients/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ storeUser, priceType }),
  });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const payload = await response.json().catch(() => null);
  const raw = extractPayload<BackendOnlineClient>(payload);
  if (!raw || typeof raw !== 'object') throw new Error('Invalid payload');
  return mapClient(raw);
}
