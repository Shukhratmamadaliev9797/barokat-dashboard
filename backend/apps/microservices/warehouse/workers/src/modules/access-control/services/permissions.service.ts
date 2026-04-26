import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, ILike, Repository } from 'typeorm';
import { Permission } from '@access-control/entities/permission.entity';
import { PermissionsQueryDto } from '../dto/permissions-query.dto';
import {
  paginateAndFilter,
  PaginationResult,
} from '@common/utils/pagination.util';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly repo: Repository<Permission>,
  ) {}

  findAll(query: PermissionsQueryDto): Promise<PaginationResult<Permission>> {
    const baseWhere: Record<string, unknown> = {};
    if (query.method) {
      baseWhere.method = query.method.toUpperCase();
    }
    if (query.path) {
      baseWhere.path = ILike(`%${query.path}%`);
    }

    const searchField = query.searchField ?? (query.search ? 'path' : undefined);
    return paginateAndFilter(this.repo, { ...query, searchField }, baseWhere);
  }

  async findOne(id: number): Promise<Permission> {
    const permission = await this.repo.findOne({
      where: { id, isActive: true },
    });
    if (!permission) throw new NotFoundException('Permission topilmadi');
    return permission;
  }

  listAll(): Promise<Permission[]> {
    return this.repo.find({
      where: { isActive: true },
      order: { path: 'ASC', method: 'ASC' },
    });
  }

  findByIds(ids: number[]): Promise<Permission[]> {
    if (!ids?.length) return Promise.resolve([]);
    return this.repo.find({ where: { id: In(ids), isActive: true } });
  }
}
