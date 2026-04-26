import {
  Injectable,
  Logger,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { cancelPurchaseReceiptDoc } from './purchase-receipt-cancel.helper';
import {
  confirmPurchaseReceiptDoc,
} from './purchase-receipt-confirm.helper';
import { findOneWithActiveLines } from './purchase-receipt-confirm-utils.helper';

@Injectable()
export class PurchaseReceiptConfirmService {
  private readonly logger = new Logger(PurchaseReceiptConfirmService.name);

  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(PurchaseReceipt)
    private readonly repo: Repository<PurchaseReceipt>,
    @InjectRepository(PurchaseReceiptLine)
    private readonly lineRepo: Repository<PurchaseReceiptLine>,
  ) {}

  async confirm(id: number, userId: string): Promise<PurchaseReceipt> {
    await confirmPurchaseReceiptDoc({
      dataSource: this.dataSource,
      repo: this.repo,
      lineRepo: this.lineRepo,
      id,
      userId,
      logger: this.logger,
    });
    return this.findOneWithActiveLines(id);
  }

  async cancel(id: number, userId: string): Promise<PurchaseReceipt> {
    await cancelPurchaseReceiptDoc({
      dataSource: this.dataSource,
      repo: this.repo,
      id,
      userId,
      logger: this.logger,
    });
    return this.findOneWithActiveLines(id);
  }

  private async findOneWithActiveLines(id: number): Promise<PurchaseReceipt> {
    return findOneWithActiveLines({
      repo: this.repo,
      lineRepo: this.lineRepo,
      id,
    });
  }
}
