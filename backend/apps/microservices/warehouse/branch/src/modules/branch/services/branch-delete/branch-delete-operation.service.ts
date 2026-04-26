import { NotFoundException } from '@nestjs/common';
import { ArchiveBranchQueryDto } from '../../dto/archive-branch-query.dto';
import { BranchDeleteDeps } from './branch-delete.types';

export async function archiveBranchAndRelations(
  deps: BranchDeleteDeps,
  id: number,
  actorUserId: string,
  query: ArchiveBranchQueryDto,
): Promise<void> {
  await deps.repo.manager.transaction(async (tx) => {
    const now = new Date();
    const txBranchRepo = tx.getRepository(deps.repo.target);
    const txInventoryRepo = tx.getRepository(deps.inventoryRepo.target);
    const txUserBranchRepo = tx.getRepository(deps.userBranchRepo.target);
    const txUserRepo = tx.getRepository(deps.userRepo.target);

    const txItem = await txBranchRepo.findOne({
      where: { id, isActive: true },
    });
    if (!txItem) throw new NotFoundException('Branch not found');

    txItem.status = 'archived';
    txItem.isActive = false;
    txItem.deletedAt = now;
    txItem.deletedBy = actorUserId;
    txItem.updatedBy = actorUserId;
    txItem.archivedAt = now;
    txItem.archivedBy = actorUserId;
    txItem.archiveReason = query.reason?.trim() || null;
    await txBranchRepo.save(txItem);

    const inventoryRows = await txInventoryRepo.find({
      where: { branchId: id, isActive: true },
    });
    for (const row of inventoryRows) {
      row.isActive = false;
      row.deletedAt = now;
      row.deletedBy = actorUserId;
      row.updatedBy = actorUserId;
    }
    if (inventoryRows.length > 0) {
      await txInventoryRepo.save(inventoryRows);
    }

    const userBranchRows = await txUserBranchRepo.find({
      where: { branchId: id, isActive: true },
    });
    const userIds = [
      ...new Set(
        userBranchRows
          .map((row) => Number(row.userId))
          .filter((userId) => Number.isInteger(userId) && userId > 0),
      ),
    ];

    if (userIds.length > 0) {
      const users = await txUserRepo.find({
        where: userIds.map((userId) => ({ id: userId, isActive: true })),
      });
      for (const user of users) {
        user.isActive = false;
        user.deletedAt = now;
        user.deletedBy = actorUserId;
        user.updatedBy = actorUserId;
      }
      if (users.length > 0) {
        await txUserRepo.save(users);
      }
    }
  });
}

export async function restoreBranchAndRelations(
  deps: BranchDeleteDeps,
  id: number,
  actorUserId: string,
) {
  return deps.repo.manager.transaction(async (tx) => {
    const txBranchRepo = tx.getRepository(deps.repo.target);
    const txInventoryRepo = tx.getRepository(deps.inventoryRepo.target);
    const txUserBranchRepo = tx.getRepository(deps.userBranchRepo.target);
    const txUserRepo = tx.getRepository(deps.userRepo.target);

    const txItem = await txBranchRepo.findOne({ where: { id } });
    if (!txItem || txItem.isActive) {
      throw new NotFoundException('Archived branch not found');
    }

    const archivedAt = txItem.archivedAt ?? txItem.deletedAt ?? null;
    txItem.status = 'active';
    txItem.isActive = true;
    txItem.deletedAt = undefined;
    txItem.deletedBy = undefined;
    txItem.updatedBy = actorUserId;
    txItem.archivedAt = null;
    txItem.archivedBy = null;
    txItem.archiveReason = null;
    await txBranchRepo.save(txItem);

    if (archivedAt) {
      const inventoryRows = await txInventoryRepo
        .createQueryBuilder('bi')
        .where('bi.branchId = :branchId', { branchId: id })
        .andWhere('bi.isActive = false')
        .andWhere('bi.deletedAt IS NOT NULL')
        .andWhere('bi.deletedAt >= :archivedAt', { archivedAt })
        .getMany();

      for (const row of inventoryRows) {
        row.isActive = true;
        row.deletedAt = undefined;
        row.deletedBy = undefined;
        row.updatedBy = actorUserId;
      }
      if (inventoryRows.length > 0) {
        await txInventoryRepo.save(inventoryRows);
      }
    }

    const userBranchRows = await txUserBranchRepo.find({
      where: { branchId: id, isActive: true },
    });
    const userIds = [
      ...new Set(
        userBranchRows
          .map((row) => Number(row.userId))
          .filter((userId) => Number.isInteger(userId) && userId > 0),
      ),
    ];

    if (userIds.length > 0) {
      const users = await txUserRepo.find({
        where: userIds.map((userId) => ({ id: userId })),
      });
      for (const user of users) {
        user.isActive = true;
        user.deletedAt = undefined;
        user.deletedBy = undefined;
        user.updatedBy = actorUserId;
      }
      if (users.length > 0) {
        await txUserRepo.save(users);
      }
    }

    return txItem;
  });
}
