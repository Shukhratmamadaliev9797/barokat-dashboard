import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OnlineDiscountController } from './online-discount.controller';
import { OnlineDiscountItem } from './entities/online-discount-item.entity';
import { OnlineDiscount } from './entities/online-discount.entity';
import { OnlineDiscountService } from './services/online-discount.service';

@Module({
  imports: [TypeOrmModule.forFeature([OnlineDiscount, OnlineDiscountItem])],
  controllers: [OnlineDiscountController],
  providers: [OnlineDiscountService],
  exports: [OnlineDiscountService],
})
export class OnlineDiscountModule {}
