import type { SupplierAktSverkaPaths } from '../types';

export function resolveSupplierAktSverkaPaths(
  pathname: string,
): SupplierAktSverkaPaths {
  const isMainWarehousePath = pathname.startsWith('/main-warehouse');
  if (!isMainWarehousePath) {
    return {
      suppliersPath: '/suppliers',
      aktSverkaPath: '/suppliers/akt-sverka',
      incomingPaymentsPath: '/suppliers/payments-in',
      outgoingPaymentsPath: '/suppliers/payments-out',
    };
  }

  return {
    suppliersPath: '/main-warehouse/suppliers',
    aktSverkaPath: '/main-warehouse/suppliers/akt-sverka',
    incomingPaymentsPath: '/main-warehouse/suppliers/payments-in',
    outgoingPaymentsPath: '/main-warehouse/suppliers/payments-out',
  };
}
