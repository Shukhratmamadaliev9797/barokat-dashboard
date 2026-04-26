import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { StockLotController } from './stock-lot.controller';
import { StockLot } from './entities/stock-lot.entity';
import { StockLotService } from './services/stock-lot.service';
import { StockLotBaseService } from './services/stock-lot-base.service';
import { StockLotCreateService } from './services/stock-lot-create.service';
import { StockLotFindAllService } from './services/stock-lot-find-all.service';
import { StockLotFindOneService } from './services/stock-lot-find-one.service';
import { StockLotUpdateService } from './services/stock-lot-update.service';
import { StockLotDeleteService } from './services/stock-lot-delete.service';

@Module({
  imports: [TypeOrmModule.forFeature([StockLot]), AccessControlCoreModule],
  controllers: [StockLotController],
  providers: [
    StockLotService,
    StockLotBaseService,
    StockLotCreateService,
    StockLotFindAllService,
    StockLotFindOneService,
    StockLotUpdateService,
    StockLotDeleteService,
  ],
  exports: [StockLotService],
})
export class StockLotModule {}
