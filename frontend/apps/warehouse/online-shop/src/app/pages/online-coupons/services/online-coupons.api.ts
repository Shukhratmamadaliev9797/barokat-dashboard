export type OnlineCouponType = 'percent' | 'fixed_amount';

export type OnlineCouponRow = {
  id: number;
  code: string;
  normalizedCode: string;
  name: string | null;
  discountType: OnlineCouponType;
  discountValue: number;
  maxDiscountAmount: number | null;
  minOrderAmount: number | null;
  usageLimit: number | null;
  perClientLimit: number | null;
  startsAt: string | null;
  endsAt: string | null;
  isActive: boolean;
  isActiveNow: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateOnlineCouponInput = {
  code: string;
  name?: string;
  discountType: OnlineCouponType;
  discountValue: number;
  maxDiscountAmount?: number;
  minOrderAmount?: number;
  usageLimit?: number;
  perClientLimit?: number;
  startsAt?: string;
  endsAt?: string;
  isActive?: boolean;
};

function gatewayApiBase() {
  return (import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api').replace(
    /\/$/,
    '',
  );
}

async function toError(response: Response): Promise<Error> {
  const payload = (await response.json().catch(() => null)) as
    | {
        message?: string | string[];
        error?: string;
      }
    | null;

  const responseMessage = Array.isArray(payload?.message)
    ? payload?.message.filter(Boolean).join(', ')
    : payload?.message;
  const normalizedMessage =
    responseMessage || payload?.error || `HTTP ${response.status}`;

  return new Error(normalizedMessage);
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

function toNullableNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function toBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true' || normalized === '1') return true;
    if (normalized === 'false' || normalized === '0') return false;
  }
  if (typeof value === 'number') {
    if (value === 1) return true;
    if (value === 0) return false;
  }
  return false;
}

function mapCoupon(row: Partial<OnlineCouponRow>): OnlineCouponRow {
  const startsAt = row.startsAt ? String(row.startsAt) : null;
  const endsAt = row.endsAt ? String(row.endsAt) : null;
  const isActive = toBoolean(row.isActive);
  const startsAtMs = startsAt ? new Date(startsAt).getTime() : null;
  const endsAtMs = endsAt ? new Date(endsAt).getTime() : null;
  const now = Date.now();
  const fallbackIsActiveNow =
    (startsAtMs === null || startsAtMs <= now) &&
    (endsAtMs === null || endsAtMs >= now);

  return {
    id: Number(row.id ?? 0),
    code: typeof row.code === 'string' ? row.code : '',
    normalizedCode:
      typeof row.normalizedCode === 'string' ? row.normalizedCode : '',
    name: typeof row.name === 'string' ? row.name : null,
    discountType: (row.discountType as OnlineCouponType) ?? 'percent',
    discountValue: Number(row.discountValue ?? 0),
    maxDiscountAmount: toNullableNumber(row.maxDiscountAmount),
    minOrderAmount: toNullableNumber(row.minOrderAmount),
    usageLimit: toNullableNumber(row.usageLimit),
    perClientLimit: toNullableNumber(row.perClientLimit),
    startsAt,
    endsAt,
    isActive,
    isActiveNow:
      row.isActiveNow !== undefined ? toBoolean(row.isActiveNow) : fallbackIsActiveNow,
    createdAt: String(row.createdAt ?? ''),
    updatedAt: String(row.updatedAt ?? ''),
  };
}

export async function fetchOnlineCoupons(): Promise<OnlineCouponRow[]> {
  const response = await fetch(`${gatewayApiBase()}/online-coupons?includeInactive=true`, {
    credentials: 'include',
  });
  if (!response.ok) throw await toError(response);
  const payload = await response.json().catch(() => null);
  return toArray<Partial<OnlineCouponRow>>(payload).map(mapCoupon);
}

export async function fetchOnlineCouponById(id: number): Promise<OnlineCouponRow> {
  const response = await fetch(`${gatewayApiBase()}/online-coupons/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) throw await toError(response);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineCouponRow>
    | null;
  return mapCoupon(payload ?? {});
}

export async function createOnlineCoupon(
  input: CreateOnlineCouponInput,
): Promise<OnlineCouponRow> {
  const response = await fetch(`${gatewayApiBase()}/online-coupons`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      code: input.code.trim(),
      name: input.name?.trim() || undefined,
      discountType: input.discountType,
      discountValue: input.discountValue,
      maxDiscountAmount: input.maxDiscountAmount,
      minOrderAmount: input.minOrderAmount,
      usageLimit: input.usageLimit,
      perClientLimit: input.perClientLimit,
      startsAt: input.startsAt,
      endsAt: input.endsAt,
      isActive: input.isActive,
    }),
  });

  if (!response.ok) throw await toError(response);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineCouponRow>
    | null;
  return mapCoupon(payload ?? {});
}

export async function updateOnlineCoupon(
  id: number,
  input: CreateOnlineCouponInput,
): Promise<OnlineCouponRow> {
  const response = await fetch(`${gatewayApiBase()}/online-coupons/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      code: input.code.trim(),
      name: input.name?.trim() || undefined,
      discountType: input.discountType,
      discountValue: input.discountValue,
      maxDiscountAmount: input.maxDiscountAmount,
      minOrderAmount: input.minOrderAmount,
      usageLimit: input.usageLimit,
      perClientLimit: input.perClientLimit,
      startsAt: input.startsAt,
      endsAt: input.endsAt,
      isActive: input.isActive,
    }),
  });

  if (!response.ok) throw await toError(response);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineCouponRow>
    | null;
  return mapCoupon(payload ?? {});
}

export async function deleteOnlineCoupon(id: number): Promise<void> {
  const response = await fetch(`${gatewayApiBase()}/online-coupons/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok && response.status !== 204) {
    throw await toError(response);
  }
}

export async function setOnlineCouponActive(
  id: number,
  isActiveNow: boolean,
): Promise<OnlineCouponRow> {
  const toggledAt = new Date().toISOString();
  const response = await fetch(`${gatewayApiBase()}/online-coupons/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(
      isActiveNow
        ? { startsAt: toggledAt, endsAt: null }
        : { endsAt: toggledAt },
    ),
  });
  if (!response.ok) throw await toError(response);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineCouponRow>
    | null;
  return mapCoupon(payload ?? {});
}
