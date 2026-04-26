import { Injectable } from '@nestjs/common';
import { CreateStockLotDto } from '../dto/create-stock-lot.dto';
import { UpdateStockLotDto } from '../dto/update-stock-lot.dto';
import { StockLot } from '../entities/stock-lot.entity';
import { StockLotCreateService } from './stock-lot-create.service';
import { StockLotFindAllService } from './stock-lot-find-all.service';
import { StockLotFindOneService } from './stock-lot-find-one.service';
import { StockLotUpdateService } from './stock-lot-update.service';
import { StockLotDeleteService } from './stock-lot-delete.service';

@Injectable()
export class StockLotService {
  constructor(
    private readonly creator: StockLotCreateService,
    private readonly findAllService: StockLotFindAllService,
    private readonly findOneService: StockLotFindOneService,
    private readonly updater: StockLotUpdateService,
    private readonly remover: StockLotDeleteService,
  ) {}

  findAll(ownerWarehouseId?: number): Promise<StockLot[]> {
    return this.findAllService.findAll(ownerWarehouseId);
  }

  findOne(id: number): Promise<StockLot> {
    return this.findOneService.findOne(id);
  }

  async create(dto: CreateStockLotDto): Promise<StockLot> {
    return this.creator.create(dto);
  }

  async update(id: number, dto: UpdateStockLotDto): Promise<StockLot> {
    return this.updater.update(id, dto);
  }

  async remove(id: number): Promise<void> {
    await this.remover.remove(id);
  }
}
