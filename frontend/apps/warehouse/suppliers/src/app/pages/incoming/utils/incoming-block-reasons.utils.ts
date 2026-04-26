export type IncomingBlockReasonKind = 'edit' | 'delete';

const FALLBACK_REASONS: Record<IncomingBlockReasonKind, string> = {
  edit: "Bu kirimni hozircha tahrirlab bo'lmaydi.",
  delete: "Bu kirimni hozircha o'chirib bo'lmaydi.",
};

function mapSingleReason(
  reason: string,
  kind: IncomingBlockReasonKind,
): string {
  const normalized = String(reason).toLowerCase();

  if (normalized.includes('arxiv')) {
    return 'Kirim arxivlangan.';
  }
  if (kind === 'edit' && normalized.includes('confirmed')) {
    return 'Faqat tasdiqlangan kirim tahrirlanadi.';
  }
  if (normalized.includes('hujjat') || normalized.includes('chegirma')) {
    return "Bu kirimga bog'langan hujjatlar bor.";
  }
  if (normalized.includes('lot') || normalized.includes('harakat')) {
    return "Bu kirimdagi mahsulotlar bo'yicha keyingi harakatlar bor.";
  }
  if (normalized.includes('transaction') || normalized.includes('lock')) {
    return "Kirim bo'yicha moliyaviy yozuvlar yakunlangan.";
  }

  return FALLBACK_REASONS[kind];
}

export function getShortIncomingBlockReasons(
  reasons: string[] | undefined,
  kind: IncomingBlockReasonKind,
): string[] {
  if (!Array.isArray(reasons) || reasons.length === 0) {
    return [FALLBACK_REASONS[kind]];
  }

  const mapped = reasons.map((reason) => mapSingleReason(reason, kind));
  return Array.from(new Set(mapped)).slice(0, 3);
}
