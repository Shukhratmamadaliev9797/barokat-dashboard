import type { BranchItem } from '../../../../services/branches.api';

export function branchMatchesFilters(
  row: BranchItem,
  normalizedSearch: string,
  regionFilter: string,
) {
  const matchesRegion = !regionFilter || (row.region ?? '') === regionFilter;
  const matchesSearch =
    !normalizedSearch ||
    [row.name, row.addressLine1, row.city, row.region, row.phoneNumber]
      .map((value) => String(value ?? '').toLowerCase())
      .some((value) => value.includes(normalizedSearch));

  return matchesRegion && matchesSearch;
}

export function branchAddressLabel(row: BranchItem) {
  return [row.addressLine1, row.city, row.region].filter(Boolean).join(', ') || '-';
}
