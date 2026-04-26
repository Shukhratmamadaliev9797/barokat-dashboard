import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { UserBranch } from '@common/entities/user-branch.entity';
import { User } from '@common/entities/user.entity';
import { BranchController } from './branch.controller';
import { BranchInventoryController } from './branch-inventory.controller';
import { BranchPaymentsController } from './branch-payments.controller';
import { BranchReplenishmentController } from './branch-replenishment.controller';
import { BranchWarehouseTransferController } from './branch-warehouse-transfer.controller';
import { Branch } from './entities/branch.entity';
import { BranchInventory } from './entities/branch-inventory.entity';
import { BranchReplenishmentRequestLine } from './entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from './entities/branch-replenishment-request.entity';
import { BranchWarehouseTransferLine } from './entities/branch-warehouse-transfer-line.entity';
import { BranchWarehouseTransfer } from './entities/branch-warehouse-transfer.entity';
import { BranchPayment } from './entities/branch-payment.entity';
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
import { BranchService } from './services/branch.service';
import { BranchUpdateService } from './services/branch-update.service';
import { BranchPaymentService } from './services/branch-payment.service';
import { BranchWarehouseTransferBaseService } from './services/branch-warehouse-transfer-base.service';
import { BranchWarehouseTransferCreateService } from './services/branch-warehouse-transfer-create.service';
import { BranchWarehouseTransferQueryService } from './services/branch-warehouse-transfer-query.service';
import { BranchWarehouseTransferService } from './services/branch-warehouse-transfer.service';
import { BranchWarehouseTransferWorkflowService } from './services/branch-warehouse-transfer-workflow.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Branch,
      BranchInventory,
      BranchReplenishmentRequest,
      BranchReplenishmentRequestLine,
      BranchWarehouseTransfer,
      BranchWarehouseTransferLine,
      BranchPayment,
      UserBranch,
      User,
    ]),
    AccessControlCoreModule,
  ],
  controllers: [
    BranchController,
    BranchInventoryController,
    BranchPaymentsController,
    BranchReplenishmentController,
    BranchWarehouseTransferController,
  ],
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
    BranchWarehouseTransferService,
    BranchWarehouseTransferBaseService,
    BranchWarehouseTransferCreateService,
    BranchWarehouseTransferQueryService,
    BranchWarehouseTransferWorkflowService,
    BranchPaymentService,
  ],
  exports: [
    BranchService,
    BranchReplenishmentService,
    BranchWarehouseTransferService,
  ],
})
export class BranchModule {}
