import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BranchInventoryResponseDto } from '../dto/branch-response.dto';
import { CreateBranchInventoryLineDto } from '../dto/create-branch.dto';
import { AdjustBranchInventoryLineDto } from '../dto/adjust-branch-inventory-line.dto';
import { normalizeInventoryLines } from '../helpers/branch-normalizer.helper';
import { toBranchInventoryResponse } from '../transformers/branch.transformer';
import { BranchBaseService } from './branch-base.service';

@Injectable()
export class BranchInventoryService extends BranchBaseService {
  async getInventory(branchId: number): Promise<BranchInventoryResponseDto[]> {
    await this.ensureActiveBranch(branchId);
    const rows = await this.inventoryRepo.find({
      where: { branchId, isActive: true },
      order: { id: 'ASC' },
    });
    return rows.map((row) => toBranchInventoryResponse(row));
  }

  async getInventoryLine(
    branchId: number,
    bookVariantId: number,
  ): Promise<BranchInventoryResponseDto> {
    await this.ensureActiveBranch(branchId);
    const row = await this.inventoryRepo.findOne({
      where: { branchId, bookVariantId, isActive: true },
    });
    if (!row) throw new NotFoundException('Inventory line not found');
    return toBranchInventoryResponse(row);
  }

  async getInventoryLineById(
    branchId: number,
    lineId: number,
  ): Promise<BranchInventoryResponseDto> {
    await this.ensureActiveBranch(branchId);
    const row = await this.inventoryRepo.findOne({
      where: { id: lineId, branchId, isActive: true },
    });
    if (!row) throw new NotFoundException('Inventory line not found');
    return toBranchInventoryResponse(row);
  }

  async adjustInventoryLine(
    branchId: number,
    bookVariantId: number,
    dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    await this.ensureActiveBranch(branchId);

    const variantId = Number(bookVariantId);
    if (!Number.isInteger(variantId) || variantId <= 0) {
      throw new BadRequestException('bookVariantId must be a positive integer');
    }

    let row = await this.inventoryRepo.findOne({
      where: { branchId, bookVariantId: variantId, isActive: true },
    });
    if (!row) {
      row = this.inventoryRepo.create({
        branchId,
        bookVariantId: variantId,
        inventoryType: 'sale',
        onHandQuantity: Math.max(0, Number(dto.onHandQuantity ?? 0)),
        reservedQuantity: Math.max(0, Number(dto.reservedQuantity ?? 0)),
        warehousePurchasePrice: Math.max(
          0,
          Number(dto.warehousePurchasePrice ?? 0),
        ).toFixed(2),
        sellingPrice:
          dto.sellingPrice === undefined
            ? null
            : Math.max(0, Number(dto.sellingPrice)).toFixed(2),
      });
    } else {
      if (dto.onHandQuantity !== undefined) {
        row.onHandQuantity = Math.max(0, Number(dto.onHandQuantity));
      }
      if (dto.reservedQuantity !== undefined) {
        row.reservedQuantity = Math.max(0, Number(dto.reservedQuantity));
      }
      if (dto.warehousePurchasePrice !== undefined) {
        row.warehousePurchasePrice = Math.max(
          0,
          Number(dto.warehousePurchasePrice),
        ).toFixed(2);
      }
      if (dto.sellingPrice !== undefined) {
        row.sellingPrice = Math.max(0, Number(dto.sellingPrice)).toFixed(2);
      }
    }

    row.lastMovementAt = new Date();
    const saved = await this.inventoryRepo.save(row);
    return toBranchInventoryResponse(saved);
  }

  async adjustInventoryLineById(
    branchId: number,
    lineId: number,
    dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    await this.ensureActiveBranch(branchId);

    const row = await this.inventoryRepo.findOne({
      where: { id: lineId, branchId, isActive: true },
    });
    if (!row) {
      throw new NotFoundException('Inventory line not found');
    }

    if (dto.onHandQuantity !== undefined) {
      row.onHandQuantity = Math.max(0, Number(dto.onHandQuantity));
    }
    if (dto.reservedQuantity !== undefined) {
      row.reservedQuantity = Math.max(0, Number(dto.reservedQuantity));
    }
    if (dto.warehousePurchasePrice !== undefined) {
      row.warehousePurchasePrice = Math.max(
        0,
        Number(dto.warehousePurchasePrice),
      ).toFixed(2);
    }
    if (dto.sellingPrice !== undefined) {
      row.sellingPrice = Math.max(0, Number(dto.sellingPrice)).toFixed(2);
    }
    if ((dto as { salePrice?: number }).salePrice !== undefined) {
      row.salePrice = Math.max(
        0,
        Number((dto as { salePrice?: number }).salePrice),
      ).toFixed(2);
    }
    if ((dto as { retailPrice?: number }).retailPrice !== undefined) {
      row.retailPrice = Math.max(
        0,
        Number((dto as { retailPrice?: number }).retailPrice),
      ).toFixed(2);
    }

    row.lastMovementAt = new Date();
    const saved = await this.inventoryRepo.save(row);
    return toBranchInventoryResponse(saved);
  }

  async replaceInventory(
    branchId: number,
    lines: CreateBranchInventoryLineDto[],
  ): Promise<BranchInventoryResponseDto[]> {
    await this.ensureActiveBranch(branchId);

    const existing = await this.inventoryRepo.find({
      where: { branchId, isActive: true },
    });
    for (const row of existing) {
      row.isActive = false;
      row.deletedAt = new Date();
    }
    if (existing.length > 0) {
      await this.inventoryRepo.save(existing);
    }

    const normalized = normalizeInventoryLines(lines);
    if (normalized.length > 0) {
      await this.inventoryRepo.save(
        normalized.map((line) =>
          this.inventoryRepo.create({
            branchId,
            bookVariantId: line.bookVariantId,
            inventoryType: 'sale',
            onHandQuantity: line.onHandQuantity,
            reservedQuantity: line.reservedQuantity,
            warehousePurchasePrice: line.warehousePurchasePrice.toFixed(2),
            sellingPrice:
              line.sellingPrice === undefined
                ? null
                : line.sellingPrice.toFixed(2),
          }),
        ),
      );
    }

    return this.getInventory(branchId);
  }
}
