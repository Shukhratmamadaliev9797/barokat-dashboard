export type ServiceName = 'root' | 'gateway';

const SERVICE_ROUTING: Record<string, ServiceName> = {
  '/auth': 'gateway',
  '/users': 'gateway',
  '/roles': 'gateway',
  '/permissions': 'gateway',
};

export function getServiceForPath(path: string): ServiceName {
  const cleanPath = path.split('?')[0].replace(/^\//, '');
  for (const [routePath, service] of Object.entries(SERVICE_ROUTING)) {
    if (cleanPath.startsWith(routePath.replace(/^\//, ''))) {
      return service;
    }
  }
  return 'root';
}

export const AUTH_PATH = {
  LOGIN: '/auth/login',
  REFRESH: '/auth/refresh',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',
};

export const USER_PATH = {
  LIST: '/users',
  DETAIL: (id: number | string) => `/users/${id}`,
};

export const ROLE_PATH = {
  LIST: '/roles',
  DETAIL: (id: number | string) => `/roles/${id}`,
};

export const PERMISSION_PATH = {
  LIST: '/permissions',
  DETAIL: (id: number | string) => `/permissions/${id}`,
};

export const BOOK_VARIANT_PATH = {
  LIST: '/book-variants',
  SEARCH: '/book-variants/search',
  DETAIL: (id: number) => `/book-variants/${id}`,
};

export const CUSTOMER_PAYMENT_PATH = {
  LIST: '/customer-payments',
  DETAIL: (id: number | string) => `/customer-payments/${id}`,
};

export const CUSTOMER_REFUND_PATH = {
  LIST: '/customer-refunds',
  DETAIL: (id: number | string) => `/customer-refunds/${id}`,
};
