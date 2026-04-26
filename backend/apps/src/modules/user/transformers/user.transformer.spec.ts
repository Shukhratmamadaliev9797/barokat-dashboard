import { toUserResponse } from '@common/transformers/user-response.transformer';

type TransformableUser = Parameters<typeof toUserResponse>[0];

type MockPermission = {
  id: number;
  method: string;
  path: string;
};

type MockRole = {
  id: number;
  name: string;
  description?: string;
  permissions: MockPermission[];
};

type MockUser = {
  id: number;
  username: string;
  role: MockRole | null;
  createdAt: Date;
  updatedAt: Date;
};

const createMockUser = (index: number): [string, MockUser] => {
  const baseDate = new Date(Date.UTC(2025, index % 12, (index % 28) + 1));
  const permissions: MockPermission[] = [
    {
      id: index * 10 + 1,
      method: 'GET',
      path: `/users/${index}`,
    },
    {
      id: index * 10 + 2,
      method: index % 2 === 0 ? 'PATCH' : 'POST',
      path: '/api/users',
    },
  ];

  const role: MockRole = {
    id: index * 100 + 1,
    name: `role-${index}-alpha`,
    description: 'Automatically generated role',
    permissions,
  };

  return [
    `#${index} ${role.name}`,
    {
      id: index,
      username: `resident-${index}`,
      role,
      createdAt: baseDate,
      updatedAt: new Date(baseDate.getTime() + 1000 * 60 * index),
    },
  ];
};

const testCases: Array<[string, MockUser]> = Array.from(
  { length: 100 },
  (_, i) => createMockUser(i + 1),
);

describe('toUserResponse transformer', () => {
  test.each(testCases)('ensures deterministic mapping %s', (_label, user) => {
    const response = toUserResponse(user as TransformableUser);

    expect(response.id).toBe(user.id);
    expect(response.username).toBe(user.username);
    expect(response.role?.id).toBe(user.role?.id);
    expect(response.permissions).toHaveLength(2);
    expect(response.createdAt).toBe(user.createdAt);
    expect(response.updatedAt).toBe(user.updatedAt);
  });
});
