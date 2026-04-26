import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { Branch } from '../entities/branch.entity';
import { buildBranchCode } from '../helpers/branch-code.helper';

@Injectable()
export class BranchBaseService {
  constructor(
    @InjectRepository(Branch)
    protected readonly repo: Repository<Branch>,
    @InjectRepository(BranchInventory)
    protected readonly inventoryRepo: Repository<BranchInventory>,
  ) {}

  async ensureActiveBranch(id: number): Promise<Branch> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Branch not found');
    return item;
  }

  async generateNextCode(name: string): Promise<string> {
    const base = buildBranchCode(name);
    const existing = await this.repo.find({
      where: { isActive: true },
      select: { branchDocument: true },
    });
    const used = new Set(
      existing.map((item) => String(item.branchDocument).toUpperCase()),
    );
    if (!used.has(base)) return base;

    let index = 2;
    while (used.has(`${base}-${index}`)) {
      index += 1;
    }
    return `${base}-${index}`;
  }

  async assertUniqueActive(
    name: string,
    branchDocument: string,
    excludeId?: number,
  ): Promise<void> {
    const byName = await this.repo.findOne({ where: { name, isActive: true } });
    if (byName && byName.id !== excludeId) {
      throw new BadRequestException(
        'Active branch with this name already exists',
      );
    }

    const byCode = await this.repo.findOne({
      where: { branchDocument, isActive: true },
    });
    if (byCode && byCode.id !== excludeId) {
      throw new BadRequestException(
        'Active branch with this branchDocument already exists',
      );
    }
  }

  async inventoryCountsByBranch(ids: number[]): Promise<Map<number, number>> {
    const result = new Map<number, number>();
    if (ids.length === 0) return result;

    const placeholders = ids.map((_, index) => `$${index + 1}`).join(', ');
    const rows = await this.repo.manager.query<
      Array<{ branchId: string; total: string }>
    >(
      `
      SELECT branch_id AS "branchId", COUNT(*)::text AS total
      FROM branch_inventory
      WHERE "isActive" = true
        AND branch_id IN (${placeholders})
      GROUP BY branch_id
      `,
      ids,
    );

    for (const row of rows) {
      result.set(Number(row.branchId), Number(row.total));
    }
    return result;
  }
}
