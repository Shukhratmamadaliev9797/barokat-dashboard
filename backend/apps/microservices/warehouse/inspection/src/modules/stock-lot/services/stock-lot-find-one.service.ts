import { Injectable } from '@nestjs/common';
import { StockLot } from '../entities/stock-lot.entity';
import { StockLotBaseService } from './stock-lot-base.service';

@Injectable()
export class StockLotFindOneService extends StockLotBaseService {
  findOne(id: number): Promise<StockLot> {
    return this.ensureExists(id);
  }
}
