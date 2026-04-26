export function formatNumber(value: number) {
  return Number(value ?? 0).toLocaleString('ru-RU');
}

export function formatDate(value: string) {
  return new Date(value).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function simplifyHardDeleteReasons(reasons?: string[] | null): string[] {
  const source = Array.isArray(reasons) ? reasons : [];
  if (!source.length) return ["Bu mahsulotni hozircha o'chirib bo'lmaydi."];

  const mapped = source.map((reason) => {
    const normalized = String(reason ?? '').toLowerCase();
    if (
      normalized.includes('inventory_movement') ||
      normalized.includes('stock_movement') ||
      normalized.includes('sale_document_line') ||
      normalized.includes('sale_return_line') ||
      normalized.includes('purchase_receipt_line') ||
      normalized.includes('supplier_return_line') ||
      normalized.includes("bog'langan") ||
      normalized.includes('boglangan') ||
      normalized.includes('hujjat')
    ) {
      return "Mahsulot boshqa hujjatlarga bog'langan.";
    }
    if (normalized.includes('lock') || normalized.includes('final')) {
      return "Bu mahsulot bo'yicha hisob-kitob yakunlangan.";
    }
    return "Bu mahsulotni hozircha o'chirib bo'lmaydi.";
  });

  return Array.from(new Set(mapped)).slice(0, 3);
}
