import { Injectable } from '@nestjs/common';
import { BranchResponseDto } from '../dto/branch-response.dto';
import { toBranchResponse } from '../transformers/branch.transformer';
import { BranchBaseService } from './branch-base.service';

@Injectable()
export class BranchFindAllService extends BranchBaseService {
  async findAll(): Promise<BranchResponseDto[]> {
    const items = await this.repo.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
    const counts = await this.inventoryCountsByBranch(
      items.map((item) => item.id),
    );
    return items.map((item) =>
      toBranchResponse(item, counts.get(item.id) ?? 0),
    );
  }
}
