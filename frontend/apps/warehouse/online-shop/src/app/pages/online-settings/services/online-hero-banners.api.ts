export type OnlineHeroBannerRow = {
  id: number;
  imageUrl: string;
  linkUrl: string | null;
  sortOrder: number;
};

type CreateOnlineHeroBannerInput = {
  file: File;
  linkUrl?: string;
  sortOrder?: number;
};

type UpdateOnlineHeroBannerInput = {
  id: number;
  file?: File | null;
  imageUrl?: string;
  linkUrl?: string;
  sortOrder?: number;
};

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function gatewayOrigin() {
  return gatewayApiBase().replace(/\/api$/, '');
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

function mapBanner(row: Partial<OnlineHeroBannerRow>): OnlineHeroBannerRow {
  return {
    id: Number(row.id ?? 0),
    imageUrl: String(row.imageUrl ?? '').trim(),
    linkUrl:
      typeof row.linkUrl === 'string' && row.linkUrl.trim()
        ? row.linkUrl.trim()
        : null,
    sortOrder: Number(row.sortOrder ?? 0),
  };
}

export function resolveHeroBannerImageUrl(imageUrl: string): string {
  const trimmed = imageUrl.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) {
    return `${gatewayOrigin()}/api${trimmed}`;
  }
  return trimmed;
}

export async function fetchOnlineHeroBanners(): Promise<OnlineHeroBannerRow[]> {
  const response = await fetch(
    `${gatewayApiBase()}/online-hero-banners?includeInactive=true`,
    {
      credentials: 'include',
    },
  );
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = await response.json().catch(() => null);
  return toArray<Partial<OnlineHeroBannerRow>>(payload).map(mapBanner);
}

async function uploadOnlineHeroBannerImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('bannerLabel', 'Hero section');
  formData.append('image', file);

  const response = await fetch(`${gatewayApiBase()}/online-hero-banners/upload-image`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json().catch(() => null)) as
    | { imageUrl?: string }
    | null;
  const uploadedImageUrl = String(payload?.imageUrl ?? '').trim();
  if (!uploadedImageUrl) throw new Error('Image upload failed');
  return uploadedImageUrl;
}

export async function createOnlineHeroBanner(
  input: CreateOnlineHeroBannerInput,
): Promise<OnlineHeroBannerRow> {
  const uploadedImageUrl = await uploadOnlineHeroBannerImage(input.file);
  const response = await fetch(`${gatewayApiBase()}/online-hero-banners`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      imageUrl: uploadedImageUrl,
      linkUrl: input.linkUrl?.trim() || undefined,
      sortOrder: input.sortOrder ?? 0,
    }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineHeroBannerRow>
    | null;
  return mapBanner(payload ?? {});
}

export async function deleteOnlineHeroBanner(id: number): Promise<void> {
  const response = await fetch(`${gatewayApiBase()}/online-hero-banners/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok && response.status !== 204) {
    throw new Error(`HTTP ${response.status}`);
  }
}

export async function updateOnlineHeroBanner(
  input: UpdateOnlineHeroBannerInput,
): Promise<OnlineHeroBannerRow> {
  let finalImageUrl = input.imageUrl?.trim() ?? '';
  if (input.file) {
    finalImageUrl = await uploadOnlineHeroBannerImage(input.file);
  }

  const response = await fetch(`${gatewayApiBase()}/online-hero-banners/${input.id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...(finalImageUrl ? { imageUrl: finalImageUrl } : {}),
      linkUrl: input.linkUrl?.trim() || undefined,
      ...(typeof input.sortOrder === 'number' ? { sortOrder: input.sortOrder } : {}),
    }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json().catch(() => null)) as
    | Partial<OnlineHeroBannerRow>
    | null;
  return mapBanner(payload ?? {});
}
