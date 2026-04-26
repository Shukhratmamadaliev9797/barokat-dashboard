import { Injectable, Logger } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { CreatePurchaseReceiptDto } from '../dto/create-purchase-receipt.dto';
import { PurchaseReceiptDeleteCheckResponseDto } from '../dto/purchase-receipt-delete-check-response.dto';
import { PurchaseReceiptEditCheckResponseDto } from '../dto/purchase-receipt-edit-check-response.dto';
import { PurchaseReceiptListResponseDto } from '../dto/purchase-receipt-list-response.dto';
import { PurchaseReceiptQueryDto } from '../dto/purchase-receipt-query.dto';
import { UpdatePurchaseReceiptDto } from '../dto/update-purchase-receipt.dto';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import {
  getPurchaseReceiptDeleteCheck,
  getPurchaseReceiptEditCheck,
} from './purchase-receipt-checks.helper';
import { createPurchaseReceiptDoc } from './purchase-receipt-create.helper';
import {
  findOnePurchaseReceipt,
  findPurchaseReceipts,
} from './purchase-receipt-query.helper';
import { removePurchaseReceiptHard } from './purchase-receipt-remove.helper';
import { updatePurchaseReceiptDoc } from './purchase-receipt-update.helper';

@Injectable()
export class PurchaseReceiptService {
  private readonly logger = new Logger(PurchaseReceiptService.name);

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(PurchaseReceipt)
    private readonly repo: Repository<PurchaseReceipt>,
    @InjectRepository(PurchaseReceiptLine)
    private readonly lineRepo: Repository<PurchaseReceiptLine>,
  ) {}

  async findAll(query: PurchaseReceiptQueryDto): Promise<PurchaseReceiptListResponseDto> {
    return findPurchaseReceipts({ repo: this.repo, query });
  }

  async findOne(id: number): Promise<PurchaseReceipt> {
    return findOnePurchaseReceipt({ repo: this.repo, lineRepo: this.lineRepo, id });
  }

  async getEditCheck(id: number): Promise<PurchaseReceiptEditCheckResponseDto> {
    return getPurchaseReceiptEditCheck({ repo: this.repo, id });
  }

  async getDeleteCheck(id: number): Promise<PurchaseReceiptDeleteCheckResponseDto> {
    return getPurchaseReceiptDeleteCheck({ repo: this.repo, id });
  }

  async create(dto: CreatePurchaseReceiptDto): Promise<PurchaseReceipt> {
    const id = await createPurchaseReceiptDoc({
      repo: this.repo,
      lineRepo: this.lineRepo,
      dto,
    });
    return this.findOne(id);
  }

  async update(
    id: number,
    dto: UpdatePurchaseReceiptDto,
    userId = 'system',
  ): Promise<PurchaseReceipt> {
    await updatePurchaseReceiptDoc({
      dataSource: this.dataSource,
      repo: this.repo,
      lineRepo: this.lineRepo,
      id,
      dto,
      userId,
      loggerName: PurchaseReceiptService.name,
    });
    return this.findOne(id);
  }

  async remove(id: number, userId = 'system'): Promise<void> {
    await removePurchaseReceiptHard({
      dataSource: this.dataSource,
      id,
      userId,
      logger: this.logger,
    });
  }
}
