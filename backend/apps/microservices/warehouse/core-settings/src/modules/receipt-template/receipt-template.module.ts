import { Module } from '@nestjs/common';
import { ReceiptTemplateController } from './receipt-template.controller';
import { ReceiptTemplateService } from './services/receipt-template.service';

@Module({
  controllers: [ReceiptTemplateController],
  providers: [ReceiptTemplateService],
  exports: [ReceiptTemplateService],
})
export class ReceiptTemplateModule {}
