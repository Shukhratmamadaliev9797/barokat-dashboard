import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@common/entities/user.entity';
import { SalaryPaymentController } from './salary-payment.controller';
import { SalaryPayment } from './entities/salary-payment.entity';
import { SalaryPaymentLine } from './entities/salary-payment-line.entity';
import { SalaryPaymentService } from './services/salary-payment.service';

@Module({
  imports: [TypeOrmModule.forFeature([SalaryPayment, SalaryPaymentLine, User])],
  controllers: [SalaryPaymentController],
  providers: [SalaryPaymentService],
  exports: [SalaryPaymentService],
})
export class SalaryPaymentModule {}
