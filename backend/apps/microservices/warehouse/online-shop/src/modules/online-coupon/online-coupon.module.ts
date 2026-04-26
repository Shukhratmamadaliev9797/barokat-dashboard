import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OnlineCouponController } from './online-coupon.controller';
import { OnlineCoupon } from './entities/online-coupon.entity';
import { OnlineCouponUsage } from './entities/online-coupon-usage.entity';
import { OnlineCouponService } from './services/online-coupon.service';

@Module({
  imports: [TypeOrmModule.forFeature([OnlineCoupon, OnlineCouponUsage])],
  controllers: [OnlineCouponController],
  providers: [OnlineCouponService],
  exports: [OnlineCouponService],
})
export class OnlineCouponModule {}
