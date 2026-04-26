import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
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
    const resolvedSalePrice =
      dto.salePrice !== undefined ? dto.salePrice : dto.sellingPrice;
    if (!row) {
      row = this.inventoryRepo.create({
        branchId,
        bookVariantId: variantId,
        onHandQuantity: Math.max(0, Number(dto.onHandQuantity ?? 0)),
        reservedQuantity: Math.max(0, Number(dto.reservedQuantity ?? 0)),
        warehousePurchasePrice: Math.max(0, Number(dto.warehousePurchasePrice ?? 0)).toFixed(2),
        sellingPrice:
          resolvedSalePrice === undefined
            ? null
            : Math.max(0, Number(resolvedSalePrice)).toFixed(2),
        salePrice:
          resolvedSalePrice === undefined
            ? null
            : Math.max(0, Number(resolvedSalePrice)).toFixed(2),
        retailPrice:
          dto.retailPrice === undefined ? null : Math.max(0, Number(dto.retailPrice)).toFixed(2),
      });
    } else {
      if (dto.onHandQuantity !== undefined) {
        row.onHandQuantity = Math.max(0, Number(dto.onHandQuantity));
      }
      if (dto.reservedQuantity !== undefined) {
        row.reservedQuantity = Math.max(0, Number(dto.reservedQuantity));
      }
      if (dto.warehousePurchasePrice !== undefined) {
        row.warehousePurchasePrice = Math.max(0, Number(dto.warehousePurchasePrice)).toFixed(2);
      }
      if (resolvedSalePrice !== undefined) {
        const normalizedSalePrice = Math.max(0, Number(resolvedSalePrice)).toFixed(2);
        row.sellingPrice = normalizedSalePrice;
        row.salePrice = normalizedSalePrice;
      }
      if (dto.retailPrice !== undefined) {
        row.retailPrice = Math.max(0, Number(dto.retailPrice)).toFixed(2);
      }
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
            onHandQuantity: line.onHandQuantity,
            reservedQuantity: line.reservedQuantity,
            warehousePurchasePrice: line.warehousePurchasePrice.toFixed(2),
            sellingPrice:
              line.salePrice === undefined ? null : line.salePrice.toFixed(2),
            salePrice: line.salePrice === undefined ? null : line.salePrice.toFixed(2),
            retailPrice:
              line.retailPrice === undefined ? null : line.retailPrice.toFixed(2),
          }),
        ),
      );
    }

    return this.getInventory(branchId);
  }
}
