export type PermissionCategoryKey =
  | 'auth'
  | 'workers'
  | 'branches'
  | 'warehouse'
  | 'clientsSuppliers'
  | 'pos'
  | 'onlineShop'
  | 'other';

export type SystemPermission = {
  id: number;
  method: string;
  path: string;
};

export type PermissionGroup = {
  key: PermissionCategoryKey;
  label: string;
  rows: SystemPermission[];
};

