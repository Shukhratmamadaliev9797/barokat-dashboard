export function resolveImageCandidates(url: string, apiBase: string) {
  if (!url) return [];
  if (url.startsWith('http://') || url.startsWith('https://')) return [url];
  const normalized = url.startsWith('/') ? url : `/${url}`;
  const origin = apiBase.replace(/\/api\/?$/, '');
  return [`${apiBase}${normalized}`, `${origin}${normalized}`, normalized];
}

export function parsePageCount(rawValue: FormDataEntryValue | null) {
  return Number(String(rawValue ?? '').replace(/\D/g, '') || '0');
}

export function toLanguageCode(name: string) {
  return (
    (name.toLowerCase().includes(' ')
      ? name.toLowerCase().slice(0, 2)
      : name.toLowerCase().slice(0, 5)) || 'uz'
  );
}
