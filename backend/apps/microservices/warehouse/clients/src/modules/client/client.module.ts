import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { ClientController } from './client.controller';
import { Client } from './entities/client.entity';
import { ClientService } from './services/client.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Client]),
    AccessControlCoreModule,
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [ClientController],
  providers: [ClientService],
  exports: [ClientService],
})
export class ClientModule {}
