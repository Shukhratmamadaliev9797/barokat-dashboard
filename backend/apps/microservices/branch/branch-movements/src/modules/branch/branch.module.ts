import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { UserBranch } from '@common/entities/user-branch.entity';
import { BranchReplenishmentController } from './branch-replenishment.controller';
import { BranchUserController } from './branch-user.controller';
import { Branch } from './entities/branch.entity';
import { BranchInventory } from './entities/branch-inventory.entity';
import { BranchReplenishmentRequestLine } from './entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from './entities/branch-replenishment-request.entity';
import { BranchBaseService } from './services/branch-base.service';
import { BranchCreateService } from './services/branch-create.service';
import { BranchDeleteService } from './services/branch-delete.service';
import { BranchFindAllService } from './services/branch-find-all.service';
import { BranchFindOneService } from './services/branch-find-one.service';
import { BranchInventoryService } from './services/branch-inventory.service';
import { BranchReplenishmentBaseService } from './services/branch-replenishment-base.service';
import { BranchReplenishmentCreateService } from './services/branch-replenishment-create.service';
import { BranchReplenishmentQueryService } from './services/branch-replenishment-query.service';
import { BranchReplenishmentService } from './services/branch-replenishment.service';
import { BranchReplenishmentWorkflowService } from './services/branch-replenishment-workflow.service';
import { BranchReplenishmentApproveService } from './services/replenishment-workflow/branch-replenishment-approve.service';
import { BranchReplenishmentCancelService } from './services/replenishment-workflow/branch-replenishment-cancel.service';
import { BranchReplenishmentDeliverService } from './services/replenishment-workflow/branch-replenishment-deliver.service';
import { BranchReplenishmentFinancialService } from './services/replenishment-workflow/branch-replenishment-financial.service';
import { BranchReplenishmentLineOperationsService } from './services/replenishment-workflow/branch-replenishment-line-operations.service';
import { BranchReplenishmentSnapshotService } from './services/replenishment-workflow/branch-replenishment-snapshot.service';
import { BranchReplenishmentStockLotService } from './services/replenishment-workflow/branch-replenishment-stock-lot.service';
import { BranchService } from './services/branch.service';
import { BranchUpdateService } from './services/branch-update.service';
import { BranchPaymentService } from './services/branch-payment.service';
import { BranchUserContextService } from './services/branch-user-context.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Branch,
      BranchInventory,
      BranchReplenishmentRequest,
      BranchReplenishmentRequestLine,
      UserBranch,
    ]),
    AccessControlCoreModule,
  ],
  controllers: [BranchUserController, BranchReplenishmentController],
  providers: [
    BranchService,
    BranchBaseService,
    BranchCreateService,
    BranchFindAllService,
    BranchFindOneService,
    BranchUpdateService,
    BranchDeleteService,
    BranchInventoryService,
    BranchReplenishmentService,
    BranchReplenishmentBaseService,
    BranchReplenishmentCreateService,
    BranchReplenishmentQueryService,
    BranchReplenishmentWorkflowService,
    BranchReplenishmentApproveService,
    BranchReplenishmentCancelService,
    BranchReplenishmentDeliverService,
    BranchReplenishmentFinancialService,
    BranchReplenishmentLineOperationsService,
    BranchReplenishmentSnapshotService,
    BranchReplenishmentStockLotService,
    BranchPaymentService,
    BranchUserContextService,
  ],
  exports: [BranchService, BranchReplenishmentService],
})
export class BranchModule {}
