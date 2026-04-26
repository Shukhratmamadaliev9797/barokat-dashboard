import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OnlineHeroBannerController } from './online-hero-banner.controller';
import { OnlineHeroBanner } from './entities/online-hero-banner.entity';
import { OnlineHeroBannerService } from './services/online-hero-banner.service';

@Module({
  imports: [TypeOrmModule.forFeature([OnlineHeroBanner])],
  controllers: [OnlineHeroBannerController],
  providers: [OnlineHeroBannerService],
  exports: [OnlineHeroBannerService],
})
export class OnlineHeroBannerModule {}

