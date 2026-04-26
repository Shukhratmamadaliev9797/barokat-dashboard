import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
import { PaginationResult } from '@common/utils/pagination.util';
import { CreateSalaryPaymentDto } from '../dto/create-salary-payment.dto';
import { SalaryPaymentListQueryDto } from '../dto/salary-payment-list-query.dto';
import {
  SalaryPaymentLineResponseDto,
  SalaryPaymentResponseDto,
} from '../dto/salary-payment-response.dto';
import { SalaryPayment } from '../entities/salary-payment.entity';
import { SalaryPaymentLine } from '../entities/salary-payment-line.entity';

@Injectable()
export class SalaryPaymentService {
  constructor(
    @InjectRepository(SalaryPayment)
    private readonly paymentRepository: Repository<SalaryPayment>,
    @InjectRepository(SalaryPaymentLine)
    private readonly paymentLineRepository: Repository<SalaryPaymentLine>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreateSalaryPaymentDto): Promise<SalaryPaymentResponseDto> {
    if (!dto.rows || dto.rows.length === 0) {
      throw new BadRequestException('rows bo‘sh bo‘lishi mumkin emas');
    }

    const employeeIds = Array.from(
      new Set(dto.rows.map((row) => Number(row.employeeId)).filter((id) => Number.isInteger(id) && id > 0)),
    );
    if (employeeIds.length !== dto.rows.length) {
      throw new BadRequestException('employeeId noto‘g‘ri');
    }

    const activeUsers = await this.userRepository.find({
      where: {
        id: In(employeeIds),
        isActive: true,
      },
    });
    const activeUserIds = new Set(activeUsers.map((user) => user.id));
    const missing = employeeIds.find((id) => !activeUserIds.has(id));
    if (missing) {
      throw new BadRequestException(`Hodim topilmadi: ${missing}`);
    }

    const paidAt = dto.paymentDate ? new Date(dto.paymentDate) : new Date();
    if (Number.isNaN(paidAt.getTime())) {
      throw new BadRequestException('paymentDate noto‘g‘ri formatda');
    }

    const payment = this.paymentRepository.create({
      paidAt,
      paidByUser: normalizeString(dto.paidByUser),
      lines: dto.rows.map((row) =>
        this.paymentLineRepository.create({
          employeeId: Number(row.employeeId),
          paymentType: row.paymentType,
          monthlySalary: toMoneyString(row.monthlySalary ?? 0),
          amount: toMoneyString(row.amount),
        }),
      ),
    });

    const saved = await this.paymentRepository.save(payment);
    return this.toResponse(saved);
  }

  async findAll(query: SalaryPaymentListQueryDto): Promise<PaginationResult<SalaryPaymentResponseDto>> {
    const page = Math.max(1, Number(query.page ?? 1));
    const take = Math.min(100, Math.max(1, Number(query.take ?? 20)));
    const skip = (page - 1) * take;

    const qb = this.paymentRepository
      .createQueryBuilder('payment')
      .leftJoinAndSelect('payment.lines', 'line')
      .leftJoinAndSelect('line.employee', 'employee')
      .where('payment.isActive = :isActive', { isActive: true })
      .andWhere('line.isActive = :lineIsActive', { lineIsActive: true });

    if (query.dateFrom) {
      qb.andWhere('payment.paidAt >= :dateFrom', { dateFrom: query.dateFrom });
    }
    if (query.dateTo) {
      qb.andWhere('payment.paidAt <= :dateTo', { dateTo: query.dateTo });
    }

    const [results, count] = await qb
      .orderBy('payment.paidAt', 'DESC')
      .addOrderBy('payment.id', 'DESC')
      .skip(skip)
      .take(take)
      .getManyAndCount();

    return {
      count,
      totalPages: Math.ceil(count / take),
      page,
      take,
      results: results.map((item) => this.toResponse(item)),
    };
  }

  async findOne(id: number): Promise<SalaryPaymentResponseDto> {
    const payment = await this.paymentRepository.findOne({
      where: { id, isActive: true },
      relations: {
        lines: {
          employee: true,
        },
      },
    });

    if (!payment) {
      throw new NotFoundException('Oylik to‘lovi topilmadi');
    }

    return this.toResponse(payment);
  }

  private toResponse(entity: SalaryPayment): SalaryPaymentResponseDto {
    return {
      id: entity.id,
      paymentDate: entity.paidAt.toISOString(),
      paidByUser: entity.paidByUser ?? null,
      lines: (entity.lines ?? [])
        .filter((line) => line.isActive !== false)
        .map((line) => this.toLineResponse(line)),
      createdAt: entity.createdAt.toISOString(),
    };
  }

  private toLineResponse(line: SalaryPaymentLine): SalaryPaymentLineResponseDto {
    const employeeName = [line.employee?.name, line.employee?.surname]
      .map((value) => String(value ?? '').trim())
      .filter(Boolean)
      .join(' ');

    return {
      id: line.id,
      employeeId: Number(line.employeeId),
      employeeName: employeeName || line.employee?.username || `#${line.employeeId}`,
      paymentType: line.paymentType,
      monthlySalary: Number(line.monthlySalary ?? 0),
      amount: Number(line.amount ?? 0),
    };
  }
}

function toMoneyString(value: number): string {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric) || numeric < 0) return '0.00';
  return numeric.toFixed(2);
}

function normalizeString(value?: string): string | null {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}
