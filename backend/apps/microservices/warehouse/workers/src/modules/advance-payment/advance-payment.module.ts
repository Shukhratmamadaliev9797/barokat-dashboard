import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@common/entities/user.entity';
import { AdvancePaymentController } from './advance-payment.controller';
import { AdvancePaymentService } from './services/advance-payment.service';
import { EmployeeAdvancePayment } from './entities/employee-advance-payment.entity';
import { AdvancePaymentCycleScheduler } from './services/advance-payment-cycle.scheduler';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeAdvancePayment, User])],
  controllers: [AdvancePaymentController],
  providers: [AdvancePaymentService, AdvancePaymentCycleScheduler],
  exports: [AdvancePaymentService],
})
export class AdvancePaymentModule {}
