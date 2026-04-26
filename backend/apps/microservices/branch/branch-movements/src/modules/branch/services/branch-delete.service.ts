import { Injectable, NotFoundException } from '@nestjs/common';
import { BranchBaseService } from './branch-base.service';

@Injectable()
export class BranchDeleteService extends BranchBaseService {
  async remove(id: number): Promise<void> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Branch not found');

    item.status = 'inactive';
    item.isActive = false;
    item.deletedAt = new Date();
    await this.repo.save(item);

    const rows = await this.inventoryRepo.find({
      where: { branchId: id, isActive: true },
    });
    for (const row of rows) {
      row.isActive = false;
      row.deletedAt = new Date();
    }
    if (rows.length > 0) {
      await this.inventoryRepo.save(rows);
    }
  }
}
