import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OnlineOrderController } from './online-order.controller';
import { OnlineAktSverkaController } from './online-akt-sverka.controller';
import { OnlineOrderLine } from './entities/online-order-line.entity';
import { OnlineOrder } from './entities/online-order.entity';
import { OnlineCoupon } from './entities/online-coupon.entity';
import { OnlineCouponUsage } from './entities/online-coupon-usage.entity';
import { OnlineSavedCard } from './entities/online-saved-card.entity';
import { OnlineOrderService } from './services/online-order.service';
import { OnlineAktSverkaService } from './services/online-akt-sverka.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OnlineOrder,
      OnlineOrderLine,
      OnlineCoupon,
      OnlineCouponUsage,
      OnlineSavedCard,
    ]),
  ],
  controllers: [OnlineOrderController, OnlineAktSverkaController],
  providers: [OnlineOrderService, OnlineAktSverkaService],
  exports: [OnlineOrderService],
})
export class OnlineOrderModule {}
