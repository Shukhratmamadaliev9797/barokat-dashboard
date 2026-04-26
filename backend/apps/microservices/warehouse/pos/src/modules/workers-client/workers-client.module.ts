import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { WorkersUserClientService } from './services/workers-user-client.service';

@Module({
  imports: [ConfigModule, HttpModule, JwtModule.register({})],
  providers: [WorkersUserClientService],
  exports: [WorkersUserClientService],
})
export class WorkersClientModule {}

