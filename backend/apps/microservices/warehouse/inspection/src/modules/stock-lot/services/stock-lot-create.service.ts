import { Injectable } from '@nestjs/common';
import { CreateStockLotDto } from '../dto/create-stock-lot.dto';
import { StockLot } from '../entities/stock-lot.entity';
import { StockLotBaseService } from './stock-lot-base.service';

@Injectable()
export class StockLotCreateService extends StockLotBaseService {
  async create(dto: CreateStockLotDto): Promise<StockLot> {
    const payload = this.buildPayload(dto);
    const stockLot = this.repo.create(payload);
    const saved = await this.repo.save(stockLot);

    const ownerWarehouseId = Number(dto.ownerWarehouseId ?? 1);
    await this.repo.manager.query(
      `INSERT INTO stock_lot_ownership
         (stock_lot_id, owner_type, owner_id, "isActive", "createdAt", "updatedAt")
       VALUES ($1, 'warehouse', $2, true, NOW(), NOW())`,
      [saved.id, ownerWarehouseId],
    );

    return saved;
  }
}
