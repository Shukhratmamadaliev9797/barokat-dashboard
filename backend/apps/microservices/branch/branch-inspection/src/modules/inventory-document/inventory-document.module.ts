import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { UserBranch } from '@common/entities/user-branch.entity';
import { InventoryDocument } from './entities/inventory-document.entity';
import { InventoryDocumentLine } from './entities/inventory-document-line.entity';
import { InventoryDocumentDelta } from './entities/inventory-document-delta.entity';
import { InventoryDocumentController } from './inventory-document.controller';
import { InventoryDocumentService } from './services/inventory-document.service';
import { InventoryDocumentConfirmService } from './services/inventory-document-confirm.service';
import { BranchUserContextService } from './services/branch-user-context.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      InventoryDocument,
      InventoryDocumentLine,
      InventoryDocumentDelta,
      UserBranch,
    ]),
    AccessControlCoreModule,
  ],
  controllers: [InventoryDocumentController],
  providers: [
    InventoryDocumentService,
    InventoryDocumentConfirmService,
    BranchUserContextService,
  ],
  exports: [InventoryDocumentService],
})
export class InventoryDocumentModule {}
