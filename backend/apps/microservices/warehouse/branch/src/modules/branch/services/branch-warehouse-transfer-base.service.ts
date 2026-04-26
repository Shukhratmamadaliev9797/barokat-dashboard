import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { BranchWarehouseTransferLine } from '../entities/branch-warehouse-transfer-line.entity';
import {
  BranchWarehouseTransfer,
  type BranchWarehouseTransferStatus,
} from '../entities/branch-warehouse-transfer.entity';
import { Branch } from '../entities/branch.entity';
import { BranchBaseService } from './branch-base.service';

@Injectable()
export class BranchWarehouseTransferBaseService extends BranchBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory)
    inventoryRepo: Repository<BranchInventory>,
    @InjectRepository(BranchWarehouseTransfer)
    protected readonly transferRepo: Repository<BranchWarehouseTransfer>,
    @InjectRepository(BranchWarehouseTransferLine)
    protected readonly lineRepo: Repository<BranchWarehouseTransferLine>,
  ) {
    super(repo, inventoryRepo);
  }

  async findTransferOrFail(id: number): Promise<BranchWarehouseTransfer> {
    const item = await this.transferRepo.findOne({
      where: { id, isActive: true },
    });
    if (!item) throw new NotFoundException('Warehouse transfer not found');
    return item;
  }

  async findLines(transferId: number): Promise<BranchWarehouseTransferLine[]> {
    return this.lineRepo.find({
      where: { transferId, isActive: true },
      order: { id: 'ASC' },
    });
  }

  ensureStatus(
    item: BranchWarehouseTransfer,
    allowed: BranchWarehouseTransferStatus[],
    action: string,
  ): void {
    if (!allowed.includes(item.status)) {
      throw new BadRequestException(
        `Cannot ${action} transfer with status '${item.status}'`,
      );
    }
  }

  async assertActiveBookVariants(ids: number[]): Promise<void> {
    const uniqueIds = [
      ...new Set(
        ids.map((value) => Number(value)).filter((value) => value > 0),
      ),
    ];
    if (!uniqueIds.length) {
      throw new BadRequestException(
        'At least one valid transfer line is required',
      );
    }

    const placeholders = uniqueIds
      .map((_, index) => `$${index + 1}`)
      .join(', ');
    const rows: Array<{ id: number | string }> =
      await this.transferRepo.manager.query(
        `SELECT id
       FROM book_variant
       WHERE "isActive" = true
         AND id IN (${placeholders})`,
        uniqueIds,
      );
    const found = new Set(rows.map((row) => Number(row.id)));
    const missing = uniqueIds.filter((value) => !found.has(value));
    if (missing.length) {
      throw new BadRequestException(
        `Inactive or missing bookVariantId values: ${missing.join(', ')}`,
      );
    }
  }
}
