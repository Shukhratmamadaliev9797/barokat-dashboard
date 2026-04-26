import type { SupplierAktSverkaPaths } from '../types';

export function resolveSupplierAktSverkaPaths(
  pathname: string,
): SupplierAktSverkaPaths {
  const isMainWarehousePath = pathname.startsWith('/main-warehouse');
  if (!isMainWarehousePath) {
    return {
      suppliersPath: '/suppliers',
      aktSverkaPath: '/suppliers/akt-sverka',
    };
  }

  return {
    suppliersPath: '/main-warehouse/suppliers',
    aktSverkaPath: '/main-warehouse/suppliers/akt-sverka',
  };
}
