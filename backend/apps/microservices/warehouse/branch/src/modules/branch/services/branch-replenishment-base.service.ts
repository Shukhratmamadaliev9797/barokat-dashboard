import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { BranchReplenishmentRequestLine } from '../entities/branch-replenishment-request-line.entity';
import {
  BranchReplenishmentRequest,
  BranchReplenishmentStatus,
} from '../entities/branch-replenishment-request.entity';
import { Branch } from '../entities/branch.entity';
import { BranchBaseService } from './branch-base.service';

@Injectable()
export class BranchReplenishmentBaseService extends BranchBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory)
    inventoryRepo: Repository<BranchInventory>,
    @InjectRepository(BranchReplenishmentRequest)
    protected readonly requestRepo: Repository<BranchReplenishmentRequest>,
    @InjectRepository(BranchReplenishmentRequestLine)
    protected readonly lineRepo: Repository<BranchReplenishmentRequestLine>,
  ) {
    super(repo, inventoryRepo);
  }

  async findRequestOrFail(id: number): Promise<BranchReplenishmentRequest> {
    const request = await this.requestRepo.findOne({
      where: { id, isActive: true },
    });
    if (!request)
      throw new NotFoundException('Replenishment request not found');
    return request;
  }

  async findLines(
    requestId: number,
  ): Promise<BranchReplenishmentRequestLine[]> {
    return this.lineRepo.find({
      where: { requestId, isActive: true },
      order: { id: 'ASC' },
    });
  }

  async assertActiveBookVariants(ids: number[]): Promise<void> {
    const uniqueIds = [
      ...new Set(
        ids.map((value) => Number(value)).filter((value) => value > 0),
      ),
    ];
    if (!uniqueIds.length) {
      throw new BadRequestException(
        'At least one valid request line is required',
      );
    }

    const placeholders = uniqueIds
      .map((_, index) => `$${index + 1}`)
      .join(', ');
    const rows: Array<{ id: number | string }> =
      await this.requestRepo.manager.query(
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

  ensureStatus(
    request: BranchReplenishmentRequest,
    allowedStatuses: BranchReplenishmentStatus[],
    action: string,
  ): void {
    if (!allowedStatuses.includes(request.status)) {
      throw new BadRequestException(
        `Cannot ${action} request with status '${request.status}'`,
      );
    }
  }
}
