import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OnlineNotificationController } from './online-notification.controller';
import { OnlineNotification } from './entities/online-notification.entity';
import { OnlineNotificationService } from './services/online-notification.service';

@Module({
  imports: [TypeOrmModule.forFeature([OnlineNotification])],
  controllers: [OnlineNotificationController],
  providers: [OnlineNotificationService],
  exports: [OnlineNotificationService],
})
export class OnlineNotificationModule {}
