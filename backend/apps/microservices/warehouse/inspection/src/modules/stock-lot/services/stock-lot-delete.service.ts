import { Injectable } from '@nestjs/common';
import { StockLotBaseService } from './stock-lot-base.service';

@Injectable()
export class StockLotDeleteService extends StockLotBaseService {
  async remove(id: number): Promise<void> {
    const stockLot = await this.ensureExists(id);
    stockLot.isActive = false;
    stockLot.deletedAt = new Date();
    await this.repo.save(stockLot);
  }
}
