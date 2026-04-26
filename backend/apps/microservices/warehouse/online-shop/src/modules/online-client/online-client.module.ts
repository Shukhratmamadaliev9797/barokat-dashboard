import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { OnlineClientController } from './online-client.controller';
import { OnlineClient } from './entities/online-client.entity';
import { OnlineClientEmailService } from './services/online-client-email.service';
import { OnlineClientSmsService } from './services/online-client-sms.service';
import { OnlineClientService } from './services/online-client.service';

@Module({
  imports: [TypeOrmModule.forFeature([OnlineClient]), AccessControlCoreModule],
  controllers: [OnlineClientController],
  providers: [OnlineClientService, OnlineClientEmailService, OnlineClientSmsService],
  exports: [OnlineClientService, OnlineClientSmsService],
})
export class OnlineClientModule {}
