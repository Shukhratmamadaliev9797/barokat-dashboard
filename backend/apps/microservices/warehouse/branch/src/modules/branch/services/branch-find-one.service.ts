import { Injectable } from '@nestjs/common';
import { BranchResponseDto } from '../dto/branch-response.dto';
import { toBranchResponse } from '../transformers/branch.transformer';
import { BranchBaseService } from './branch-base.service';

@Injectable()
export class BranchFindOneService extends BranchBaseService {
  async findOne(id: number): Promise<BranchResponseDto | null> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) return null;
    const counts = await this.inventoryCountsByBranch([item.id]);
    return toBranchResponse(item, counts.get(item.id) ?? 0);
  }
}
