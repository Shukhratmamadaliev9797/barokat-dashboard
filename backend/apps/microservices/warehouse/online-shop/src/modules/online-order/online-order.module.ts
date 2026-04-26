import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OnlineOrderController } from './online-order.controller';
import { OnlineOrderRefundController } from './online-order-refund.controller';
import { OnlineAktSverkaController } from './online-akt-sverka.controller';
import { OnlineOrderLine } from './entities/online-order-line.entity';
import { OnlineOrder } from './entities/online-order.entity';
import { OnlineOrderRefund } from './entities/online-order-refund.entity';
import { OnlineSavedCard } from './entities/online-saved-card.entity';
import { OnlineOrderService } from './services/online-order.service';
import { OnlineNotificationModule } from '../online-notification/online-notification.module';
import { OnlineAktSverkaService } from './services/online-akt-sverka.service';
import { OnlineCouponModule } from '../online-coupon/online-coupon.module';
import { OnlineDiscountModule } from '../online-discount/online-discount.module';
import { OnlineClientModule } from '../online-client/online-client.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OnlineOrder,
      OnlineOrderLine,
      OnlineOrderRefund,
      OnlineSavedCard,
    ]),
    OnlineNotificationModule,
    OnlineCouponModule,
    OnlineDiscountModule,
    OnlineClientModule,
  ],
  controllers: [
    OnlineOrderController,
    OnlineOrderRefundController,
    OnlineAktSverkaController,
  ],
  providers: [OnlineOrderService, OnlineAktSverkaService],
  exports: [OnlineOrderService],
})
export class OnlineOrderModule {}
