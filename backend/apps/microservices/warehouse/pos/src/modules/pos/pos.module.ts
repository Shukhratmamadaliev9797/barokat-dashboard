import { Module } from '@nestjs/common';
import { PosController } from './pos.controller';
import { NetProfitController } from './net-profit.controller';
import { PosService } from './services/pos.service';
import { NetProfitService } from './services/net-profit.service';
import { WorkersClientModule } from '../workers-client/workers-client.module';

@Module({
  imports: [WorkersClientModule],
  controllers: [PosController, NetProfitController],
  providers: [PosService, NetProfitService],
})
export class PosModule {}
