import { Injectable } from '@nestjs/common';
import { BranchInventoryResponseDto, BranchResponseDto } from '../dto/branch-response.dto';
import { CreateBranchDto, CreateBranchInventoryLineDto } from '../dto/create-branch.dto';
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
import { BranchPaymentItemDto, BranchPaymentListResponseDto } from '../dto/branch-payment-response.dto';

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

  remove(id: number): Promise<void> {
    return this.remover.remove(id);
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

  adjustInventoryLine(
    branchId: number,
    bookVariantId: number,
    dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    return this.inventoryService.adjustInventoryLine(branchId, bookVariantId, dto);
  }

  replaceInventory(
    branchId: number,
    lines: CreateBranchInventoryLineDto[],
  ): Promise<BranchInventoryResponseDto[]> {
    return this.inventoryService.replaceInventory(branchId, lines);
  }

  listPayments(query: BranchPaymentQueryDto): Promise<BranchPaymentListResponseDto> {
    return this.paymentService.list(query);
  }

  createPayment(dto: CreateBranchPaymentDto): Promise<BranchPaymentItemDto> {
    return this.paymentService.create(dto);
  }

  getBalance(branchId: number): Promise<BranchBalanceResponseDto> {
    return this.paymentService.getBalance(branchId);
  }
}
