export function buildBranchCode(name: string): string {
  const normalized = String(name ?? '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 20);

  if (!normalized) return 'BRANCH';
  return normalized;
}
