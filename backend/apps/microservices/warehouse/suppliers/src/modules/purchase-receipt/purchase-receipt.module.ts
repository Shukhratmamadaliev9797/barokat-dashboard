import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { PurchaseReceipt } from './entities/purchase-receipt.entity';
import { PurchaseReceiptLine } from './entities/purchase-receipt-line.entity';
import { PurchaseReceiptController } from './purchase-receipt.controller';
import { PurchaseReceiptService } from './services/purchase-receipt.service';
import { PurchaseReceiptConfirmService } from './services/purchase-receipt-confirm.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([PurchaseReceipt, PurchaseReceiptLine]),
    AccessControlCoreModule,
  ],
  controllers: [PurchaseReceiptController],
  providers: [PurchaseReceiptService, PurchaseReceiptConfirmService],
  exports: [PurchaseReceiptService],
})
export class PurchaseReceiptModule {}
