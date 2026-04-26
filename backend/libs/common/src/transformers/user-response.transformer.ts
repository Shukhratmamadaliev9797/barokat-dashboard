import { UserResponseDto } from '@contracts/index';
import { Role } from '@access-control/entities/role.entity';
import { Permission } from '@access-control/entities/permission.entity';

type MappableUser = {
  id: number;
  username: string;
  name?: string | null;
  surname?: string | null;
  phoneNumber?: string | null;
  email?: string | null;
  address?: string | null;
  monthlySalary?: string | null;
  arrivalTime?: string | null;
  departureTime?: string | null;
  employmentStatus?: 'active' | 'terminated' | null;
  role?: Role | null;
  permissions?: Permission[];
  createdAt: Date;
  updatedAt: Date;
};

export function toUserResponse(user: MappableUser): UserResponseDto {
  const role = user.role
    ? {
        id: user.role.id,
        name: user.role.name,
        permissions:
          user.role.permissions?.map((permission) => ({
            id: permission.id,
            method: permission.method,
            path: permission.path,
          })) ?? [],
      }
    : null;

  const permissions =
    role?.permissions?.map((permission) => ({
      id: permission.id,
      method: permission.method,
      path: permission.path,
    })) ?? [];

  return {
    id: user.id,
    username: user.username,
    name: user.name ?? null,
    surname: user.surname ?? null,
    phoneNumber: user.phoneNumber ?? null,
    email: user.email ?? null,
    address: user.address ?? null,
    monthlySalary: user.monthlySalary ?? null,
    arrivalTime: user.arrivalTime ?? null,
    departureTime: user.departureTime ?? null,
    employmentStatus: user.employmentStatus === 'terminated' ? 'terminated' : 'active',
    role,
    permissions,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
