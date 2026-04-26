import { Injectable } from '@nestjs/common';
import { StockLot } from '../entities/stock-lot.entity';
import { StockLotBaseService } from './stock-lot-base.service';

@Injectable()
export class StockLotFindAllService extends StockLotBaseService {
  findAll(ownerWarehouseId?: number): Promise<StockLot[]> {
    if (Number.isInteger(ownerWarehouseId) && Number(ownerWarehouseId) > 0) {
      return this.repo
        .createQueryBuilder('sl')
        .where('sl."isActive" = true')
        .andWhere(
          `
          EXISTS (
            SELECT 1
            FROM stock_lot_ownership slo
            WHERE slo.stock_lot_id = sl.id
              AND slo.owner_type = 'warehouse'
              AND slo.owner_id = :ownerWarehouseId
              AND slo."isActive" = true
          )
          `,
          { ownerWarehouseId: Number(ownerWarehouseId) },
        )
        .orderBy('sl.receivedAt', 'DESC')
        .getMany();
    }

    return this.repo.find({
      where: { isActive: true },
      order: { receivedAt: 'DESC' },
    });
  }
}
