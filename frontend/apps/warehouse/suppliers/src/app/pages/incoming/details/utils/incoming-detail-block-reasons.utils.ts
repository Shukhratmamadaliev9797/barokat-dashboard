function mapReason(reason: string, mode: 'edit' | 'delete'): string {
  const normalized = String(reason).toLowerCase();
  if (normalized.includes('arxiv')) return 'Kirim arxivlangan.';
  if (mode === 'edit' && normalized.includes('confirmed')) {
    return "Faqat tasdiqlangan kirim tahrirlanadi.";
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
  return mode === 'edit'
    ? "Bu kirimni hozircha tahrirlab bo'lmaydi."
    : "Bu kirimni hozircha o'chirib bo'lmaydi.";
}

export function getShortBlockReasons(
  reasons: string[] | undefined,
  mode: 'edit' | 'delete',
): string[] {
  const source = Array.isArray(reasons) ? reasons : [];
  if (!source.length) {
    return [
      mode === 'edit'
        ? 'Bu kirimni hozircha tahrirlab bo‘lmaydi.'
        : "Bu kirimni o'chirib bo'lmaydi.",
    ];
  }
  return Array.from(new Set(source.map((reason) => mapReason(reason, mode)))).slice(0, 3);
}

