// src/user/services/user-base.service.ts
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';
import {
  paginateAndFilter,
  PaginationResult,
} from '@common/utils/pagination.util';
import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
import { Permission } from '@access-control/entities/permission.entity';
import { Role } from '@access-control/entities/role.entity';

export type UserView = {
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
  employmentStatus: 'active' | 'terminated';
  role: Role | null;
  permissions: Permission[];
  createdAt: Date;
  updatedAt: Date;
};

const HASH_ROUNDS = 10; // single source of truth

@Injectable()
export class UserBaseService {
  constructor(
    @InjectRepository(User)
    protected readonly usersRepository: Repository<User>,
  ) {}

  protected toView(u: User): UserView {
    return {
      id: u.id,
      username: u.username,
      name: u.name ?? null,
      surname: u.surname ?? null,
      phoneNumber: u.phoneNumber ?? null,
      email: u.email ?? null,
      address: u.address ?? null,
      monthlySalary: u.monthlySalary ?? null,
      arrivalTime: u.arrivalTime ?? null,
      departureTime: u.departureTime ?? null,
      employmentStatus: u.employmentStatus === 'terminated' ? 'terminated' : 'active',
      role: u.role ?? null,
      permissions: this.collectPermissions(u.role),
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
    };
  }

  protected collectPermissions(role?: Role | null): Permission[] {
    if (!role) return [];
    return role.permissions ?? [];
  }

  protected async getActiveUserOrThrow(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id, isActive: true, employmentStatus: 'active' },
    });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return user;
  }

  protected async ensureUsernameUnique(
    username: string,
    excludeUserId?: number,
  ): Promise<void> {
    const exists = await this.usersRepository.findOne({
      where: { username, isActive: true, employmentStatus: 'active' },
    });
    if (exists && exists.id !== excludeUserId) {
      throw new BadRequestException('Foydalanuvchi nomi allaqachon mavjud');
    }
  }

  protected hashPassword(plain: string): Promise<string> {
    return bcrypt.hash(plain, HASH_ROUNDS);
  }

  // shared list helper (keeps pagination util in one place)
  protected async listActive(
    query: PaginationQueryDto,
  ): Promise<PaginationResult<UserView>> {
    const page = await paginateAndFilter(this.usersRepository, query, {
      isActive: true,
      employmentStatus: 'active',
    });
    return {
      ...page,
      results: page.results.map((u) => this.toView(u)),
    };
  }
}
