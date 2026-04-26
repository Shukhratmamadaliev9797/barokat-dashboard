/**
 * Generates a Purchase Receipt number in format GRN-YYYY-NNNN
 * e.g. GRN-2024-0001
 */
export function generatePurchaseReceiptNumber(
  year: number,
  sequence: number,
): string {
  return `GRN-${year}-${String(sequence).padStart(4, '0')}`;
}

/**
 * Returns the next sequential document number for the given year.
 * @param year          - 4-digit year
 * @param existingCount - count of documents already created this year (0-based)
 */
export function buildNextPurchaseReceiptNumber(
  year: number,
  existingCount: number,
): string {
  return generatePurchaseReceiptNumber(year, existingCount + 1);
}
