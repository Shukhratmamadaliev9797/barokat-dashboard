export function buildNextBranchWarehouseTransferNumber(
  year: number,
  countThisYear: number,
): string {
  const next = countThisYear + 1;
  return `BWT-${year}-${String(next).padStart(4, '0')}`;
}
