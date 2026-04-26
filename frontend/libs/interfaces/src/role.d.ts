import type { Permission } from './permission.js';

export type Role = {
  id: number;
  name: string;
  permissions: Permission[];
};
