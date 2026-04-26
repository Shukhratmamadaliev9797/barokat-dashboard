export function generateSaleDocumentNumber(year: number, sequence: number): string {
  return `SAL-${year}-${String(sequence).padStart(4, '0')}`;
}

export function buildNextSaleDocumentNumber(year: number, existingCount: number): string {
  return generateSaleDocumentNumber(year, existingCount + 1);
}
