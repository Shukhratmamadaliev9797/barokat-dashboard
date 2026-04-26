// src/user/services/user-find-all.service.ts
import { Injectable } from '@nestjs/common';
import { PaginationResult } from '@common/utils/pagination.util';
import { UserBaseService, UserView } from './user-base.service';
import { UserListQueryDto } from '../dto/user-list-query.dto';
import { User } from '@common/entities/user.entity';
import { UserBranch } from '@common/entities/user-branch.entity';

@Injectable()
export class UserFindAllService extends UserBaseService {
  async findAll(
    query: UserListQueryDto,
  ): Promise<PaginationResult<UserView>> {
    if (query.branchId) {
      return this.listActiveByBranch(query);
    }
    if (query.scope === 'branch') {
      return this.listActiveByScope(query, 'branch');
    }
    return this.listActiveByScope(query, 'warehouse');
  }

  private async listActiveByBranch(
    query: UserListQueryDto,
  ): Promise<PaginationResult<UserView>> {
    const page = Number(query.page ?? 1);
    const take = Number(query.take ?? 6);
    const skip = Math.max(0, (page - 1) * take);

    const qb = this.usersRepository
      .createQueryBuilder('usr')
      .innerJoin(
        UserBranch,
        'ub',
        'ub.user_id = usr.id AND ub."isActive" = true AND ub.branch_id = :branchId',
        { branchId: query.branchId },
      )
      .leftJoinAndSelect('usr.role', 'role')
      .leftJoinAndSelect('role.permissions', 'permission')
      .where('usr."isActive" = true')
      .andWhere(`usr.employment_status = 'active'`);

    if (query.search?.trim()) {
      qb.andWhere('usr.username ILIKE :search', {
        search: `%${query.search.trim()}%`,
      });
    }

    const allowedSortFields = new Set<keyof User>(['id', 'username', 'createdAt', 'updatedAt']);
    const sortField = allowedSortFields.has(query.sortField as keyof User)
      ? (query.sortField as keyof User)
      : 'createdAt';
    const sortOrder = query.sortOrder === 'ASC' ? 'ASC' : 'DESC';

    const [results, count] = await qb
      .orderBy(`usr.${String(sortField)}`, sortOrder)
      .skip(skip)
      .take(take)
      .getManyAndCount();

    return {
      count,
      results: results.map((u) => this.toView(u)),
      totalPages: Math.ceil(count / take),
      page,
      take,
    };
  }

  private async listActiveByScope(
    query: UserListQueryDto,
    scope: 'warehouse' | 'branch',
  ): Promise<PaginationResult<UserView>> {
    const page = Number(query.page ?? 1);
    const take = Number(query.take ?? 6);
    const skip = Math.max(0, (page - 1) * take);

    const qb = this.usersRepository
      .createQueryBuilder('usr')
      .leftJoin(
        UserBranch,
        'ub',
        'ub.user_id = usr.id AND ub."isActive" = true',
      )
      .leftJoinAndSelect('usr.role', 'role')
      .leftJoinAndSelect('role.permissions', 'permission')
      .where('usr."isActive" = true')
      .andWhere(`usr.employment_status = 'active'`);

    if (scope === 'branch') {
      qb.andWhere('ub.id IS NOT NULL');
    } else {
      qb.andWhere('ub.id IS NULL');
    }

    if (query.search?.trim()) {
      qb.andWhere('usr.username ILIKE :search', {
        search: `%${query.search.trim()}%`,
      });
    }

    const allowedSortFields = new Set<keyof User>([
      'id',
      'username',
      'createdAt',
      'updatedAt',
    ]);
    const sortField = allowedSortFields.has(query.sortField as keyof User)
      ? (query.sortField as keyof User)
      : 'createdAt';
    const sortOrder = query.sortOrder === 'ASC' ? 'ASC' : 'DESC';

    const [results, count] = await qb
      .orderBy(`usr.${String(sortField)}`, sortOrder)
      .skip(skip)
      .take(take)
      .getManyAndCount();

    return {
      count,
      results: results.map((u) => this.toView(u)),
      totalPages: Math.ceil(count / take),
      page,
      take,
    };
  }
}
