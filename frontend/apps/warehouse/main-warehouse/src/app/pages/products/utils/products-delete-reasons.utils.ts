export function mapShortHardDeleteBlockedReasons(reasons: string[]) {
  if (!reasons.length) return ["Bu tovarni hozircha o'chirib bo'lmaydi."];

  const mapped = reasons.map((reason) => {
    const normalized = String(reason).toLowerCase();
    if (
      normalized.includes("bog'langan hujjatlar mavjud") ||
      normalized.includes('inventory_movement') ||
      normalized.includes('stock_movement') ||
      normalized.includes('purchase_receipt_line') ||
      normalized.includes('sale_document_line') ||
      normalized.includes('sale_return_line') ||
      normalized.includes('supplier_return_line')
    ) {
      return "Bu tovarga kirim/savdo/qaytarish yozuvlari bog'langan.";
    }
    if (normalized.includes('qoldiq') || normalized.includes('stock')) {
      return "Tovarda qoldiq bor, avval qoldiqni nol qiling.";
    }
    if (normalized.includes('balans') || normalized.includes('account')) {
      return "Tovarga bog'liq hisob yozuvlari mavjud.";
    }
    return "Bu tovarni hozircha o'chirib bo'lmaydi.";
  });

  return Array.from(new Set(mapped)).slice(0, 3);
}
