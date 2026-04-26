import { Injectable } from '@nestjs/common';
import { StockLot } from '../entities/stock-lot.entity';
import { StockLotBaseService } from './stock-lot-base.service';

@Injectable()
export class StockLotFindAllService extends StockLotBaseService {
  findAll(): Promise<StockLot[]> {
    return this.repo.find({
      where: { isActive: true },
      order: { receivedAt: 'DESC' },
    });
  }
}
