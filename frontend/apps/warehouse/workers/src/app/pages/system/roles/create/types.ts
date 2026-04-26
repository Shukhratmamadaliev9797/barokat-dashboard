export type PermissionCategoryKey =
  | 'auth'
  | 'workers'
  | 'branches'
  | 'warehouse'
  | 'clientsSuppliers'
  | 'coreSettings'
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

export type CompositePermissionViewItem = {
  key: string;
  label: string;
  permissionIds: number[];
};

export type CompositePermissionViewSection = {
  key: string;
  title: string;
  displayTitle: string;
  items: CompositePermissionViewItem[];
};
