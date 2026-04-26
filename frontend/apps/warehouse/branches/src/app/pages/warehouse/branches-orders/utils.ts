import type { BranchItem } from '../../../services/branches.api';

export function buildBranchAddress(branch: BranchItem): string {
  const parts = [branch.addressLine1, branch.city, branch.region]
    .map((value) => (value ?? '').trim())
    .filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : '-';
}
