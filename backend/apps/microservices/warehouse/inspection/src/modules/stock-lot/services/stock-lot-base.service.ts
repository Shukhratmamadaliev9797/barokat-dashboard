import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStockLotDto } from '../dto/create-stock-lot.dto';
import { UpdateStockLotDto } from '../dto/update-stock-lot.dto';
import { StockLot } from '../entities/stock-lot.entity';

interface NormalizedStockLotPayload {
  bookVariantId?: number;
  supplierId?: number;
  purchaseReceiptId?: number;
  quantity?: number;
  costPrice?: string;
  wholesalePrice?: string;
  salePrice?: string;
  retailPrice?: string;
  lotNumber?: string;
  receivedAt?: Date;
}

@Injectable()
export class StockLotBaseService {
  constructor(
    @InjectRepository(StockLot)
    protected readonly repo: Repository<StockLot>,
  ) {}

  protected toDecimalString(value: number): string {
    return value.toFixed(2);
  }

  protected normalizeLotNumber(value: string | undefined): string | undefined {
    return value?.trim() || undefined;
  }

  protected buildPayload(
    dto: Partial<CreateStockLotDto | UpdateStockLotDto>,
  ): NormalizedStockLotPayload {
    const payload: NormalizedStockLotPayload = {};
    if (dto.bookVariantId !== undefined)
      payload.bookVariantId = dto.bookVariantId;
    if (dto.supplierId !== undefined) payload.supplierId = dto.supplierId;
    if (dto.purchaseReceiptId !== undefined) {
      payload.purchaseReceiptId = dto.purchaseReceiptId;
    }
    if (dto.quantity !== undefined) payload.quantity = dto.quantity;
    if (dto.costPrice !== undefined) {
      payload.costPrice = this.toDecimalString(dto.costPrice);
    }
    if (dto.wholesalePrice !== undefined) {
      payload.wholesalePrice = this.toDecimalString(dto.wholesalePrice);
    }
    if (dto.salePrice !== undefined) {
      payload.salePrice = this.toDecimalString(dto.salePrice);
    }
    if (dto.retailPrice !== undefined) {
      payload.retailPrice = this.toDecimalString(dto.retailPrice);
    }
    if (dto.lotNumber !== undefined) {
      payload.lotNumber = this.normalizeLotNumber(dto.lotNumber);
    }
    if (dto.receivedAt !== undefined) {
      payload.receivedAt = new Date(dto.receivedAt);
    }
    return payload;
  }

  protected assignPayload(
    target: StockLot,
    dto: Partial<CreateStockLotDto | UpdateStockLotDto>,
  ): StockLot {
    const payload = this.buildPayload(dto);
    if (payload.bookVariantId !== undefined)
      target.bookVariantId = payload.bookVariantId;
    if (payload.supplierId !== undefined)
      target.supplierId = payload.supplierId;
    if (payload.purchaseReceiptId !== undefined) {
      target.purchaseReceiptId = payload.purchaseReceiptId;
    }
    if (payload.quantity !== undefined) target.quantity = payload.quantity;
    if (payload.costPrice !== undefined) target.costPrice = payload.costPrice;
    if (payload.wholesalePrice !== undefined) {
      target.wholesalePrice = payload.wholesalePrice;
    }
    if (payload.salePrice !== undefined) target.salePrice = payload.salePrice;
    if (payload.retailPrice !== undefined)
      target.retailPrice = payload.retailPrice;
    if (payload.lotNumber !== undefined) target.lotNumber = payload.lotNumber;
    if (payload.receivedAt !== undefined)
      target.receivedAt = payload.receivedAt;
    return target;
  }

  async ensureExists(id: number): Promise<StockLot> {
    const stockLot = await this.repo.findOne({
      where: { id, isActive: true },
    });
    if (!stockLot) {
      throw new NotFoundException('Partiya topilmadi');
    }
    return stockLot;
  }
}
