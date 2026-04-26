export type OnlineDiscountType = 'percent' | 'fixed_amount' | 'fixed_price';

export type OnlineDiscountRow = {
  id: number;
  bookVariantIds: number[];
  bookVariantId: number | null;
  name: string | null;
  discountType: OnlineDiscountType;
  discountValue: number;
  startsAt: string | null;
  endsAt: string | null;
  isActive: boolean;
  isActiveNow: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateOnlineDiscountInput = {
  bookVariantIds: number[];
  name?: string;
  discountType: OnlineDiscountType;
  discountValue: number;
  startsAt?: string;
  endsAt?: string;
};

function gatewayApiBase() {
  return (import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api').replace(
    /\/$/,
    '',
  );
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

function mapDiscount(row: Partial<OnlineDiscountRow>): OnlineDiscountRow {
  const rawVariantIds = Array.isArray(row.bookVariantIds)
    ? row.bookVariantIds
    : row.bookVariantId !== undefined && row.bookVariantId !== null
      ? [row.bookVariantId]
      : [];
  const bookVariantIds = [...new Set(
    rawVariantIds
      .map((value) => Number(value))
      .filter((value) => Number.isInteger(value) && value > 0),
  )];

  const startsAt = row.startsAt ? String(row.startsAt) : null;
  const endsAt = row.endsAt ? String(row.endsAt) : null;
  const now = Date.now();
  const startsAtMs = startsAt ? new Date(startsAt).getTime() : null;
  const endsAtMs = endsAt ? new Date(endsAt).getTime() : null;
  const fallbackIsActiveNow =
    (startsAtMs === null || startsAtMs <= now) &&
    (endsAtMs === null || endsAtMs >= now);

  return {
    id: Number(row.id ?? 0),
    bookVariantIds,
    bookVariantId: bookVariantIds[0] ?? null,
    name: typeof row.name === 'string' ? row.name : null,
    discountType: (row.discountType as OnlineDiscountType) ?? 'percent',
    discountValue: Number(row.discountValue ?? 0),
    startsAt,
    endsAt,
    isActive: toBoolean(row.isActive),
    isActiveNow: row.isActiveNow !== undefined ? toBoolean(row.isActiveNow) : fallbackIsActiveNow,
    createdAt: String(row.createdAt ?? ''),
    updatedAt: String(row.updatedAt ?? ''),
  };
}

export async function fetchOnlineDiscounts(): Promise<OnlineDiscountRow[]> {
  const response = await fetch(`${gatewayApiBase()}/online-discounts?includeInactive=true`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = await response.json().catch(() => null);
  return toArray<Partial<OnlineDiscountRow>>(payload).map(mapDiscount);
}

export async function fetchOnlineDiscountById(id: number): Promise<OnlineDiscountRow> {
  const response = await fetch(`${gatewayApiBase()}/online-discounts/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineDiscountRow>
    | null;
  return mapDiscount(payload ?? {});
}

export async function createOnlineDiscount(
  input: CreateOnlineDiscountInput,
): Promise<OnlineDiscountRow> {
  const response = await fetch(`${gatewayApiBase()}/online-discounts`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      bookVariantIds: input.bookVariantIds,
      name: input.name?.trim() || undefined,
      discountType: input.discountType,
      discountValue: input.discountValue,
      startsAt: input.startsAt || undefined,
      endsAt: input.endsAt || undefined,
    }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineDiscountRow>
    | null;
  return mapDiscount(payload ?? {});
}

export async function updateOnlineDiscount(
  id: number,
  input: CreateOnlineDiscountInput,
): Promise<OnlineDiscountRow> {
  const response = await fetch(`${gatewayApiBase()}/online-discounts/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      bookVariantIds: input.bookVariantIds,
      name: input.name?.trim() || undefined,
      discountType: input.discountType,
      discountValue: input.discountValue,
      startsAt: input.startsAt || undefined,
      endsAt: input.endsAt || undefined,
    }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineDiscountRow>
    | null;
  return mapDiscount(payload ?? {});
}

export async function deleteOnlineDiscount(id: number): Promise<void> {
  const response = await fetch(`${gatewayApiBase()}/online-discounts/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok && response.status !== 204) {
    throw new Error(`HTTP ${response.status}`);
  }
}

export async function setOnlineDiscountActive(
  id: number,
  isActiveNow: boolean,
): Promise<OnlineDiscountRow> {
  const toggledAt = new Date().toISOString();
  const response = await fetch(`${gatewayApiBase()}/online-discounts/${id}`, {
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
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineDiscountRow>
    | null;
  return mapDiscount(payload ?? {});
}
