import { Injectable } from '@nestjs/common';
import {
  BranchInventoryResponseDto,
  BranchResponseDto,
} from '../dto/branch-response.dto';
import {
  CreateBranchDto,
  CreateBranchInventoryLineDto,
} from '../dto/create-branch.dto';
import { AdjustBranchInventoryLineDto } from '../dto/adjust-branch-inventory-line.dto';
import { UpdateBranchDto } from '../dto/update-branch.dto';
import { BranchCreateService } from './branch-create.service';
import { BranchFindAllService } from './branch-find-all.service';
import { BranchFindOneService } from './branch-find-one.service';
import { BranchUpdateService } from './branch-update.service';
import { BranchDeleteService } from './branch-delete.service';
import { BranchInventoryService } from './branch-inventory.service';
import { BranchPaymentService } from './branch-payment.service';
import { BranchPaymentQueryDto } from '../dto/branch-payment-query.dto';
import { CreateBranchPaymentDto } from '../dto/create-branch-payment.dto';
import { BranchBalanceResponseDto } from '../dto/branch-balance-response.dto';
import {
  BranchPaymentItemDto,
  BranchPaymentListResponseDto,
} from '../dto/branch-payment-response.dto';
import { ArchiveBranchQueryDto } from '../dto/archive-branch-query.dto';
import { BranchArchiveCheckResponseDto } from '../dto/branch-archive-check-response.dto';

@Injectable()
export class BranchService {
  constructor(
    private readonly creator: BranchCreateService,
    private readonly finderAll: BranchFindAllService,
    private readonly finderOne: BranchFindOneService,
    private readonly updater: BranchUpdateService,
    private readonly remover: BranchDeleteService,
    private readonly inventoryService: BranchInventoryService,
    private readonly paymentService: BranchPaymentService,
  ) {}

  findAll(): Promise<BranchResponseDto[]> {
    return this.finderAll.findAll();
  }

  findOne(id: number): Promise<BranchResponseDto | null> {
    return this.finderOne.findOne(id);
  }

  create(dto: CreateBranchDto): Promise<BranchResponseDto> {
    return this.creator.create(dto);
  }

  update(id: number, dto: UpdateBranchDto): Promise<BranchResponseDto> {
    return this.updater.update(id, dto);
  }

  remove(
    id: number,
    actorUserId: string,
    query: ArchiveBranchQueryDto,
  ): Promise<void> {
    return this.remover.remove(id, actorUserId, query);
  }

  restore(id: number, actorUserId: string): Promise<BranchResponseDto> {
    return this.remover.restore(id, actorUserId);
  }

  getArchiveCheck(id: number): Promise<BranchArchiveCheckResponseDto> {
    return this.remover.getArchiveCheck(id);
  }

  hardDeleteCheck(id: number): Promise<{
    canDelete: boolean;
    references: Array<{ table: string; column: string; count: number }>;
    reasons: string[];
  }> {
    return this.remover.hardDeleteCheck(id);
  }

  hardDelete(id: number): Promise<void> {
    return this.remover.hardDelete(id);
  }

  getInventory(branchId: number): Promise<BranchInventoryResponseDto[]> {
    return this.inventoryService.getInventory(branchId);
  }

  getInventoryLine(
    branchId: number,
    bookVariantId: number,
  ): Promise<BranchInventoryResponseDto> {
    return this.inventoryService.getInventoryLine(branchId, bookVariantId);
  }

  getInventoryLineById(
    branchId: number,
    lineId: number,
  ): Promise<BranchInventoryResponseDto> {
    return this.inventoryService.getInventoryLineById(branchId, lineId);
  }

  adjustInventoryLine(
    branchId: number,
    bookVariantId: number,
    dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    return this.inventoryService.adjustInventoryLine(
      branchId,
      bookVariantId,
      dto,
    );
  }

  adjustInventoryLineById(
    branchId: number,
    lineId: number,
    dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    return this.inventoryService.adjustInventoryLineById(branchId, lineId, dto);
  }

  replaceInventory(
    branchId: number,
    lines: CreateBranchInventoryLineDto[],
  ): Promise<BranchInventoryResponseDto[]> {
    return this.inventoryService.replaceInventory(branchId, lines);
  }

  listPayments(
    query: BranchPaymentQueryDto,
  ): Promise<BranchPaymentListResponseDto> {
    return this.paymentService.list(query);
  }

  createPayment(dto: CreateBranchPaymentDto): Promise<BranchPaymentItemDto> {
    return this.paymentService.create(dto);
  }

  updatePayment(
    paymentId: number,
    dto: CreateBranchPaymentDto,
  ): Promise<BranchPaymentItemDto> {
    return this.paymentService.update(paymentId, dto);
  }

  removePayment(paymentId: number): Promise<void> {
    return this.paymentService.remove(paymentId);
  }

  getBalance(branchId: number): Promise<BranchBalanceResponseDto> {
    return this.paymentService.getBalance(branchId);
  }
}
