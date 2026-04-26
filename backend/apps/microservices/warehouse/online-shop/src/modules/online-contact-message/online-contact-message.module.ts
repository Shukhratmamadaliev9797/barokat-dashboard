import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/index';
import { OnlineContactMessageController } from './online-contact-message.controller';
import { OnlineContactMessage } from './entities/online-contact-message.entity';
import { OnlineContactMessageService } from './services/online-contact-message.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([OnlineContactMessage]),
    AccessControlCoreModule,
  ],
  controllers: [OnlineContactMessageController],
  providers: [OnlineContactMessageService],
  exports: [OnlineContactMessageService],
})
export class OnlineContactMessageModule {}
