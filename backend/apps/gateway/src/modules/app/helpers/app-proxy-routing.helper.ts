import type { ProxyTarget } from '../contracts/proxy-target.contract';

const BRANCH_USER_PREFIXES = ['/branch', '/branch-user-service'];
const BRANCH_INVENTORY_PREFIXES = ['/branch-inventory-service'];
const BRANCH_INSPECTION_PREFIXES = ['/branch-inspection-service'];
const BRANCH_PREFIXES = ['/branches', '/replenishment-requests', '/warehouse-transfers'];
const BRANCH_MOVEMENTS_PREFIXES = [
  '/branch-movements-service',
  '/branch/replenishment-requests',
  '/replenishment-requests',
];
const WORKERS_PREFIXES = [
  '/app',
  '/users',
  '/roles',
  '/permissions',
  '/salary-payments',
  '/advance-payments',
  '/worker-akt-sverka',
];
const SUPPLIERS_PREFIXES = [
  '/suppliers',
  '/supplier-returns',
  '/supplier-discounts',
  '/purchase-receipts',
];
const CLIENTS_PREFIXES = ['/clients', '/customer-refunds', '/customer-payments', '/financial-transactions'];
const ONLINE_SHOP_PREFIXES = [
  '/online-clients',
  '/online-clients-service',
  '/online-notifications',
  '/online-notifications-service',
  '/online-hero-banners',
  '/online-hero-banners-service',
  '/online-shop',
  '/online-shop-service',
  '/online-contact-messages',
  '/online-contact-messages-service',
  '/online-book-comments',
  '/online-book-comments-service',
  '/online-discounts',
  '/online-discounts-service',
  '/online-coupons',
  '/online-coupons-service',
];
const ONLINE_ORDERS_PREFIXES = [
  '/online-orders',
  '/online-orders-service',
  '/online-akt-sverka',
];
const INSPECTION_PREFIXES = [
  '/inspection-service',
  '/cash-flows',
  '/purchase-receipts',
  '/inventory-documents',
  '/receiving',
  '/receiving-documents',
];
const MAIN_WAREHOUSE_PREFIXES = [
  '/uploads',
  '/main-warehouse',
  '/authors',
  '/publishers',
  '/categories',
  '/languages',
  '/books',
  '/book-variants',
  '/book-collections',
  '/inventory-batches',
  '/stock-lots',
  '/reports',
];
const POS_PREFIXES = ['/pos', '/sale-documents', '/sale-returns'];
const BRANCH_POS_PREFIXES = [
  '/branch-pos',
  '/branch-sale-documents',
  '/branch-sale-returns',
  '/branch-pos-service',
];
const CORE_SETTINGS_PREFIXES = ['/exchange-rates', '/pos/receipt-template'];

export function resolveProxyTarget(path: string): ProxyTarget {
  if (path === '/uploads/online-hero-banners' || path.startsWith('/uploads/online-hero-banners/')) {
    return 'onlineShop';
  }
  if (matchesAnyPrefix(path, WORKERS_PREFIXES)) return 'workers';
  if (matchesAnyPrefix(path, BRANCH_INVENTORY_PREFIXES) || isBranchInventoryPath(path)) {
    return 'branchInventory';
  }
  if (
    matchesAnyPrefix(path, BRANCH_INSPECTION_PREFIXES) ||
    isBranchInspectionPath(path)
  ) {
    return 'branchInspection';
  }
  if (matchesAnyPrefix(path, BRANCH_MOVEMENTS_PREFIXES) || isBranchReplenishmentPath(path)) {
    return 'branchMovements';
  }
  if (matchesAnyPrefix(path, BRANCH_USER_PREFIXES)) return 'branchUser';
  if (matchesAnyPrefix(path, BRANCH_PREFIXES)) return 'branch';
  if (matchesAnyPrefix(path, SUPPLIERS_PREFIXES)) return 'suppliers';
  if (matchesAnyPrefix(path, CLIENTS_PREFIXES)) return 'clients';
  if (matchesAnyPrefix(path, ONLINE_ORDERS_PREFIXES)) return 'onlineOrders';
  if (matchesAnyPrefix(path, ONLINE_SHOP_PREFIXES)) return 'onlineShop';
  if (matchesAnyPrefix(path, INSPECTION_PREFIXES)) return 'inspection';
  if (matchesAnyPrefix(path, CORE_SETTINGS_PREFIXES)) return 'coreSettings';
  if (matchesAnyPrefix(path, BRANCH_POS_PREFIXES)) return 'branchPos';
  if (matchesAnyPrefix(path, POS_PREFIXES)) return 'pos';
  if (matchesAnyPrefix(path, MAIN_WAREHOUSE_PREFIXES)) return 'mainWarehouse';
  return 'app';
}

export function resolveForwardPath(
  target: ProxyTarget,
  normalizedPath: string,
  strippedPath: string,
): string {
  if (strippedPath.startsWith('/uploads')) return strippedPath;
  if (target === 'coreSettings' && !normalizedPath.startsWith('/api/')) {
    return `/api${strippedPath === '/' ? '' : strippedPath}`;
  }
  return normalizedPath;
}

function isBranchReplenishmentPath(path: string): boolean {
  return /^\/branches\/\d+\/replenishment-requests(?:\/|$)/.test(path);
}

function isBranchInventoryPath(path: string): boolean {
  return /^\/branch\/inventory(?:\/|$)/.test(path) || /^\/branches\/\d+\/inventory(?:\/|$)/.test(path);
}

function isBranchInspectionPath(path: string): boolean {
  return /^\/branch\/inventory-documents(?:\/|$)/.test(path);
}

function matchesAnyPrefix(path: string, prefixes: readonly string[]): boolean {
  return prefixes.some((prefix) => matchesPrefix(path, prefix));
}

function matchesPrefix(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}
