import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { UserBranch } from '@common/entities/user-branch.entity';
import { User } from '@common/entities/user.entity';
import { ArchiveBranchQueryDto } from '../dto/archive-branch-query.dto';
import { BranchArchiveCheckResponseDto } from '../dto/branch-archive-check-response.dto';
import { BranchResponseDto } from '../dto/branch-response.dto';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { BranchReplenishmentRequest } from '../entities/branch-replenishment-request.entity';
import { BranchWarehouseTransfer } from '../entities/branch-warehouse-transfer.entity';
import { Branch } from '../entities/branch.entity';
import { toBranchResponse } from '../transformers/branch.transformer';
import { collectBranchArchiveCheck } from './branch-delete/branch-delete-archive-check.service';
import {
  buildBranchHardDeleteReasons,
  collectBranchHardDeleteReferences,
} from './branch-delete/branch-delete-hard-check.service';
import {
  archiveBranchAndRelations,
  restoreBranchAndRelations,
} from './branch-delete/branch-delete-operation.service';
import { BranchDeleteDeps } from './branch-delete/branch-delete.types';
import { BranchBaseService } from './branch-base.service';

@Injectable()
export class BranchDeleteService extends BranchBaseService {
  private readonly deps: BranchDeleteDeps;

  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory)
    inventoryRepo: Repository<BranchInventory>,
    @InjectRepository(UserBranch)
    private readonly userBranchRepo: Repository<UserBranch>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(BranchReplenishmentRequest)
    private readonly replenishmentRepo: Repository<BranchReplenishmentRequest>,
    @InjectRepository(BranchWarehouseTransfer)
    private readonly transferRepo: Repository<BranchWarehouseTransfer>,
  ) {
    super(repo, inventoryRepo);
    this.deps = {
      repo,
      inventoryRepo,
      userBranchRepo,
      userRepo,
      replenishmentRepo,
      transferRepo,
    };
  }

  async hardDeleteCheck(id: number): Promise<{
    canDelete: boolean;
    references: Array<{ table: string; column: string; count: number }>;
    reasons: string[];
  }> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Branch not found');

    const references = await collectBranchHardDeleteReferences(
      this.dataSource,
      id,
    );
    const check = await collectBranchArchiveCheck(this.deps, id);
    const reasons = buildBranchHardDeleteReasons(references, check);

    return {
      canDelete: reasons.length === 0,
      references,
      reasons,
    };
  }

  async hardDelete(id: number): Promise<void> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Branch not found');

    const check = await this.hardDeleteCheck(id);
    if (!check.canDelete) {
      throw new BadRequestException({
        message: "Fillialni o'chirib bo'lmaydi",
        reasons: check.reasons,
      });
    }

    await this.repo.manager.query(`DELETE FROM branch WHERE id = $1`, [id]);
  }

  async remove(
    id: number,
    actorUserId: string,
    query: ArchiveBranchQueryDto,
  ): Promise<void> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Branch not found');

    const check = await collectBranchArchiveCheck(this.deps, id);
    const hasBlockingDocuments =
      check.openReplenishmentCount > 0 || check.openTransferCount > 0;
    if (hasBlockingDocuments) {
      throw new BadRequestException(
        `Fillial arxivlanmaydi: tugallanmagan hujjatlar bor (buyurtma: ${check.openReplenishmentCount}, o'tkazma: ${check.openTransferCount}).`,
      );
    }

    const requiresForce =
      check.activeWorkerCount > 0 ||
      check.totalOnHandQuantity > 0 ||
      check.totalReservedQuantity > 0 ||
      check.debtRows.length > 0;
    if (requiresForce && !query.force) {
      const debtText =
        check.debtRows.length > 0
          ? `qarz: ${check.debtRows
              .map((row) => `${row.currency}=${row.balance.toFixed(2)}`)
              .join(', ')}`
          : 'qarz: yo‘q';
      const warningMessage = [
        `Ogohlantirish: fillialda qoldiq/qarz yoki bog'langan hodim bor`,
        `(hodim: ${check.activeWorkerCount}, onHand: ${check.totalOnHandQuantity}, reserved: ${check.totalReservedQuantity}, ${debtText}).`,
        `Tasdiqlash uchun force=true yuboring.`,
      ].join(' ');
      throw new BadRequestException(warningMessage);
    }

    await archiveBranchAndRelations(this.deps, id, actorUserId, query);
  }

  async getArchiveCheck(id: number): Promise<BranchArchiveCheckResponseDto> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Branch not found');

    const check = await collectBranchArchiveCheck(this.deps, id);
    const hasBlockingDocuments =
      check.openReplenishmentCount > 0 || check.openTransferCount > 0;
    const requiresForce =
      check.activeWorkerCount > 0 ||
      check.totalOnHandQuantity > 0 ||
      check.totalReservedQuantity > 0 ||
      check.debtRows.length > 0;

    return {
      canArchive: !hasBlockingDocuments,
      hasBlockingDocuments,
      requiresForce,
      openReplenishmentCount: check.openReplenishmentCount,
      openTransferCount: check.openTransferCount,
      activeWorkerCount: check.activeWorkerCount,
      totalOnHandQuantity: check.totalOnHandQuantity,
      totalReservedQuantity: check.totalReservedQuantity,
      debtRows: check.debtRows,
    };
  }

  async restore(id: number, actorUserId: string): Promise<BranchResponseDto> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item || item.isActive) {
      throw new NotFoundException('Archived branch not found');
    }

    const restored = await restoreBranchAndRelations(
      this.deps,
      id,
      actorUserId,
    );
    const counts = await this.inventoryCountsByBranch([id]);
    return toBranchResponse(restored, counts.get(id) ?? 0);
  }
}
