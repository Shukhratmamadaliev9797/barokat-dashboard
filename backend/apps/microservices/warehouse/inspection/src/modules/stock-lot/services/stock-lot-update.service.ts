import { Injectable } from '@nestjs/common';
import { UpdateStockLotDto } from '../dto/update-stock-lot.dto';
import { StockLot } from '../entities/stock-lot.entity';
import { StockLotBaseService } from './stock-lot-base.service';

@Injectable()
export class StockLotUpdateService extends StockLotBaseService {
  async update(id: number, dto: UpdateStockLotDto): Promise<StockLot> {
    const stockLot = await this.ensureExists(id);
    this.assignPayload(stockLot, dto);
    const saved = await this.repo.save(stockLot);

    if (dto.ownerWarehouseId !== undefined) {
      const ownerWarehouseId = Number(dto.ownerWarehouseId);
      const updated = await this.repo.manager.query<
        Array<{ id: number | string }>
      >(
        `UPDATE stock_lot_ownership
         SET owner_id = $1, "updatedAt" = NOW()
         WHERE stock_lot_id = $2
           AND owner_type = 'warehouse'
           AND "isActive" = true
         RETURNING id`,
        [ownerWarehouseId, id],
      );
      if (updated.length === 0) {
        await this.repo.manager.query(
          `INSERT INTO stock_lot_ownership
             (stock_lot_id, owner_type, owner_id, "isActive", "createdAt", "updatedAt")
           VALUES ($1, 'warehouse', $2, true, NOW(), NOW())`,
          [id, ownerWarehouseId],
        );
      }
    }

    return saved;
  }
}
