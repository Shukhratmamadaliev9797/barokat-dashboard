const moduleLabelMap: Record<string, string> = {
  users: 'Hodimlar',
  roles: 'Rollar',
  permissions: 'Ruxsatlar',
  clients: 'Xaridorlar',
  books: 'Kitoblar',
  'book-variants': 'Kitob variantlari',
  categories: 'Kategoriyalar',
  suppliers: "Ta'minotchilar",
  branches: 'Filiallar',
  'inventory-batches': 'Partiyalar',
  'purchase-receipts': 'Kirimlar',
  'sale-documents': 'Savdolar',
  'sale-returns': 'Qaytishlar',
  'supplier-returns': "Ta'minotchiga qaytarish",
  'supplier-discounts': "Ta'minotchi chegirmalari",
  'exchange-rates': 'Valyuta kurslari',
  'financial-transactions': 'Moliyaviy tranzaksiyalar',
  authors: 'Mualliflar',
  publishers: 'Nashriyotlar',
  languages: 'Tillar',
  auth: 'Autentifikatsiya',
};

const actionLabelMap: Record<string, string> = {
  POST: "Yangi qo'shish",
  PATCH: 'Tahrirlash',
  PUT: 'Tahrirlash',
  DELETE: "O'chirish",
};

const segmentLabelMap: Record<string, string> = {
  balance: 'balans',
  balances: 'balans',
  report: 'hisobot',
  reports: 'hisobotlar',
  reconciliation: 'solishtirma',
  reconciliations: 'solishtirmalar',
  payment: "to'lov",
  payments: "to'lovlar",
  transaction: 'tranzaksiya',
  transactions: 'tranzaksiyalar',
  detail: 'batafsil',
  details: 'batafsil',
  archive: 'arxiv',
  current: 'joriy',
  confirm: 'tasdiqlash',
  cancel: 'bekor qilish',
  status: 'holat',
  draft: 'qoralama',
  line: 'qator',
  lines: 'qatorlar',
};

function normalizeSegments(path: string) {
  const cleaned = path.replace(/^\/+/, '');
  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'api') return parts.slice(1);
  return parts;
}

function isDynamicSegment(segment: string) {
  return segment.startsWith(':') || /^\d+$/.test(segment);
}

function formatSegmentLabel(segment: string) {
  const lowered = segment.toLowerCase();
  if (segmentLabelMap[lowered]) return segmentLabelMap[lowered];
  return lowered.replace(/-/g, ' ');
}

export function formatPermissionLabel(permission: {
  method: string;
  path: string;
}) {
  const method = String(permission.method || '').toUpperCase();
  const segments = normalizeSegments(permission.path);
  const rawModule = segments[0] ?? '';
  const moduleLabel = moduleLabelMap[rawModule] ?? rawModule;

  const remainingSegments = segments.slice(1);
  const hasDynamicPart = remainingSegments.some(isDynamicSegment);
  const staticTail = remainingSegments
    .filter((segment) => !isDynamicSegment(segment))
    .map(formatSegmentLabel);

  let actionLabel = actionLabelMap[method] ?? method;
  if (method === 'GET') {
    actionLabel = hasDynamicPart
      ? "Bitta yozuvni ko'rish"
      : "Ro'yxatni ko'rish";
  }

  const tailLabel = staticTail.length ? ` (${staticTail.join(' / ')})` : '';
  return `${moduleLabel} - ${actionLabel}${tailLabel}`;
}
