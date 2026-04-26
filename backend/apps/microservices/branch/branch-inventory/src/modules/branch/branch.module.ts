import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { UserBranch } from '@common/entities/user-branch.entity';
import { BranchInventoryController } from './branch-inventory.controller';
import { BranchUserInventoryController } from './branch-user-inventory.controller';
import { Branch } from './entities/branch.entity';
import { BranchInventory } from './entities/branch-inventory.entity';
import { BranchBaseService } from './services/branch-base.service';
import { BranchInventoryService } from './services/branch-inventory.service';
import { BranchUserContextService } from './services/branch-user-context.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Branch, BranchInventory, UserBranch]),
    AccessControlCoreModule,
  ],
  controllers: [BranchInventoryController, BranchUserInventoryController],
  providers: [BranchBaseService, BranchInventoryService, BranchUserContextService],
  exports: [BranchInventoryService],
})
export class BranchModule {}
