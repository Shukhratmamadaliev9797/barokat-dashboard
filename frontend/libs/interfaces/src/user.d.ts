import type { Permission } from './permission.js';
import type { Role } from './role.js';

export type User = {
  id: number;
  username: string;
  name?: string | null;
  surname?: string | null;
  phoneNumber?: string | null;
  email?: string | null;
  address?: string | null;
  role: Role | null;
  permissions: Permission[];
  createdAt: string;
  updatedAt: string;
};
