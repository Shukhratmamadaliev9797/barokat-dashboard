import type {
  PermissionCategoryKey,
  PermissionGroup,
  SystemPermission,
} from '../types';

export const roleDetailsCheckboxStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  accentColor: 'var(--color-blue-primary)',
} as const;

const permissionCategoryOrder: PermissionCategoryKey[] = [
  'auth',
  'workers',
  'branches',
  'warehouse',
  'clientsSuppliers',
  'pos',
  'onlineShop',
  'other',
];

export function detectPermissionCategory(path: string): PermissionCategoryKey {
  if (path.startsWith('/api/auth/')) return 'auth';
  if (
    path.startsWith('/api/users') ||
    path.startsWith('/api/roles') ||
    path.startsWith('/api/permissions') ||
    path.startsWith('/api/salary-payments')
  ) {
    return 'workers';
  }
  if (
    path.startsWith('/api/branches') ||
    path.startsWith('/api/replenishment-requests') ||
    path.startsWith('/api/branch')
  ) {
    return 'branches';
  }
  if (
    path.startsWith('/api/books') ||
    path.startsWith('/api/book-variants') ||
    path.startsWith('/api/inventory') ||
    path.startsWith('/api/purchase-receipts')
  ) {
    return 'warehouse';
  }
  if (
    path.startsWith('/api/clients') ||
    path.startsWith('/api/suppliers') ||
    path.startsWith('/api/customer-') ||
    path.startsWith('/api/supplier-') ||
    path.startsWith('/api/financial-transactions')
  ) {
    return 'clientsSuppliers';
  }
  if (
    path.startsWith('/api/pos') ||
    path.startsWith('/api/sale-documents') ||
    path.startsWith('/api/sale-returns')
  ) {
    return 'pos';
  }
  if (path.startsWith('/api/online-')) return 'onlineShop';
  return 'other';
}

export function categoryLabel(category: PermissionCategoryKey): string {
  if (category === 'auth') return 'Auth';
  if (category === 'workers') return 'Hodimlar';
  if (category === 'branches') return 'Filliallar';
  if (category === 'warehouse') return 'Asosiy ombor';
  if (category === 'clientsSuppliers') return 'Xaridor/Taminotchi';
  if (category === 'pos') return 'POS';
  if (category === 'onlineShop') return "Onlayn do'kon";
  return "Boshqa endpoint'lar";
}

export function buildPermissionGroups(
  permissions: SystemPermission[],
): PermissionGroup[] {
  return permissionCategoryOrder
    .map((category) => {
      const rows = permissions.filter(
        (permission) => detectPermissionCategory(permission.path) === category,
      );
      return {
        key: category,
        label: categoryLabel(category),
        rows,
      };
    })
    .filter((group) => group.rows.length > 0);
}

