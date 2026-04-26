import type { SystemUser } from '../../services/system-access.api';
import type { SystemUsersFilterValues } from '../types';

export function buildSystemUserFullName(user: SystemUser): string {
  return [user.name, user.surname].filter(Boolean).join(' ').trim() || user.username;
}

export function filterSystemUsers(
  rows: SystemUser[],
  { query, roleId }: SystemUsersFilterValues,
): SystemUser[] {
  const normalizedQuery = query.trim().toLowerCase();

  return rows.filter((user) => {
    if (roleId !== 'all' && String(user.role?.id ?? '') !== roleId) return false;
    if (!normalizedQuery) return true;

    const fullName = buildSystemUserFullName(user);

    return (
      fullName.toLowerCase().includes(normalizedQuery) ||
      String(user.role?.name ?? '')
        .toLowerCase()
        .includes(normalizedQuery) ||
      String(user.phoneNumber ?? '')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  });
}
