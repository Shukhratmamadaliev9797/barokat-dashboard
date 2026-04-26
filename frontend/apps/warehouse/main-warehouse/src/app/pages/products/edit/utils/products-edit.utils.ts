export function resolveImageCandidatesFactory(apiBaseUrl: string) {
  const mainWarehouseApiBase = apiBaseUrl.replace(/\/$/, '');
  const mainWarehouseOrigin = mainWarehouseApiBase.replace(/\/api\/?$/, '');

  return (url: string) => {
    if (!url) return [];
    if (url.startsWith('http://') || url.startsWith('https://')) return [url];
    const normalized = url.startsWith('/') ? url : `/${url}`;
    return [
      `${mainWarehouseApiBase}${normalized}`,
      `${mainWarehouseOrigin}${normalized}`,
      normalized,
    ];
  };
}
