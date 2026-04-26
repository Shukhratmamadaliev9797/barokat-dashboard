import { Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { PaginationResult } from '@common/utils/pagination.util';
import { EmployeeAdvancePayment } from '../entities/employee-advance-payment.entity';
import { CreateAdvancePaymentDto } from '../dto/create-advance-payment.dto';
import { AdvancePaymentResponseDto } from '../dto/advance-payment-response.dto';
import { AdvancePaymentSummaryDto } from '../dto/advance-payment-summary.dto';
import { AdvancePaymentListQueryDto } from '../dto/advance-payment-list-query.dto';
import { createAdvancePayment } from './advance-payment-create.helper';
import { deleteAdvancePayment } from './advance-payment-delete.helper';
import {
  findAdvancePayments,
  getAdvancePaymentCycles,
  getAdvancePaymentSummary,
} from './advance-payment-query.helper';
import { mapCycleRow } from './advance-payment.types';

@Injectable()
export class AdvancePaymentService {
  constructor(
    @InjectRepository(EmployeeAdvancePayment)
    private readonly advancePaymentRepo: Repository<EmployeeAdvancePayment>,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async create(
    dto: CreateAdvancePaymentDto,
  ): Promise<AdvancePaymentResponseDto> {
    return createAdvancePayment({
      dataSource: this.dataSource,
      advancePaymentRepo: this.advancePaymentRepo,
      dto,
    });
  }

  async getSummary(
    employeeId: number,
    at?: string,
  ): Promise<AdvancePaymentSummaryDto> {
    return getAdvancePaymentSummary({
      dataSource: this.dataSource,
      employeeId,
      at,
    });
  }

  async getEmployeeCycles(employeeId: number): Promise<
    Array<{
      id: number;
      year: number;
      month: number;
      baseSalary: number;
      advancePaidTotal: number;
      salaryPaidTotal: number;
      remainingAmount: number;
    }>
  > {
    const rows = await getAdvancePaymentCycles({
      dataSource: this.dataSource,
      employeeId,
    });
    return rows.map((row) => mapCycleRow(row));
  }

  async findAll(
    query: AdvancePaymentListQueryDto,
  ): Promise<PaginationResult<AdvancePaymentResponseDto>> {
    return findAdvancePayments({ dataSource: this.dataSource, query });
  }

  async delete(paymentId: number): Promise<void> {
    await deleteAdvancePayment({
      dataSource: this.dataSource,
      paymentId,
    });
  }

  async update(
    paymentId: number,
    dto: CreateAdvancePaymentDto,
  ): Promise<AdvancePaymentResponseDto> {
    await deleteAdvancePayment({
      dataSource: this.dataSource,
      paymentId,
    });
    return createAdvancePayment({
      dataSource: this.dataSource,
      advancePaymentRepo: this.advancePaymentRepo,
      dto,
    });
  }
}
