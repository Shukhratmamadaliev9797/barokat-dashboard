import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectDataSource } from '@nestjs/typeorm';
import type { DataSource } from 'typeorm';
import { seedCurrentMonthCyclesForAllActiveEmployees } from './advance-payment-cycle-seed.helper';

@Injectable()
export class AdvancePaymentCycleScheduler implements OnModuleInit {
  private readonly logger = new Logger(AdvancePaymentCycleScheduler.name);

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.seedCurrentMonthCycles('startup');
  }

  @Cron('0 5 0 1 * *', { timeZone: 'Asia/Tashkent' })
  async handleMonthlyCycleSeed(): Promise<void> {
    await this.seedCurrentMonthCycles('monthly-cron');
  }

  private async seedCurrentMonthCycles(reason: string): Promise<void> {
    try {
      const seededCount = await seedCurrentMonthCyclesForAllActiveEmployees({
        dataSource: this.dataSource,
      });
      this.logger.log(
        `employee_salary_cycle seed finished (${reason}), processed: ${seededCount}`,
      );
    } catch (error) {
      this.logger.error(
        `employee_salary_cycle seed failed (${reason})`,
        error instanceof Error ? error.stack : String(error),
      );
    }
  }
}
