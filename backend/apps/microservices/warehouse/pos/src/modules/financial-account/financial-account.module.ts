import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinancialAccount } from './entities/financial-account.entity';
import { FinancialAccountService } from './services/financial-account.service';

@Module({
  imports: [TypeOrmModule.forFeature([FinancialAccount])],
  providers: [FinancialAccountService],
  exports: [FinancialAccountService],
})
export class FinancialAccountModule {}
