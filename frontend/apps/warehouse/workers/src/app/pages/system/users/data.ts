export type Role = { id: string; name: string };

export type UserRow = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  isActive: boolean;
  createdAt: string;
  role: Role;
};

export const ROLE_OPTIONS: Role[] = [
  { id: '1', name: 'admin' },
  { id: '2', name: 'manager' },
  { id: '3', name: 'operator' },
];

export const USERS: UserRow[] = [
  {
    id: '1',
    firstName: 'Aziz',
    lastName: 'Karimov',
    phone: '+998 90 123 45 67',
    isActive: true,
    createdAt: '2026-02-20T10:00:00.000Z',
    role: ROLE_OPTIONS[0],
  },
  {
    id: '2',
    firstName: 'Dilshod',
    lastName: 'Tursunov',
    phone: '+998 91 234 56 78',
    isActive: false,
    createdAt: '2026-02-12T12:00:00.000Z',
    role: ROLE_OPTIONS[1],
  },
  {
    id: '3',
    firstName: 'Malika',
    lastName: 'Rasulova',
    phone: '+998 93 345 67 89',
    isActive: true,
    createdAt: '2026-01-30T09:30:00.000Z',
    role: ROLE_OPTIONS[2],
  },
];
