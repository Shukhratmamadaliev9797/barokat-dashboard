import { Repository } from 'typeorm';
import { UserBranch } from '@common/entities/user-branch.entity';
import { User } from '@common/entities/user.entity';
import { BranchInventory } from '../../entities/branch-inventory.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchWarehouseTransfer } from '../../entities/branch-warehouse-transfer.entity';
import { Branch } from '../../entities/branch.entity';

export type BranchArchiveCheckResult = {
  openReplenishmentCount: number;
  openTransferCount: number;
  totalReplenishmentCount: number;
  totalTransferCount: number;
  activeWorkerCount: number;
  activeInventoryLineCount: number;
  totalOnHandQuantity: number;
  totalReservedQuantity: number;
  debtRows: Array<{ currency: string; balance: number }>;
};

export type BranchDeleteDeps = {
  repo: Repository<Branch>;
  inventoryRepo: Repository<BranchInventory>;
  userBranchRepo: Repository<UserBranch>;
  userRepo: Repository<User>;
  replenishmentRepo: Repository<BranchReplenishmentRequest>;
  transferRepo: Repository<BranchWarehouseTransfer>;
};
