export function buildNextBranchReplenishmentNumber(
  year: number,
  countThisYear: number,
): string {
  const seq = String(countThisYear + 1).padStart(4, '0');
  return `BRR-${year}-${seq}`;
}
