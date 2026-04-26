import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { WorkerAktSverkaWorkersQueryDto } from '../dto/worker-akt-sverka-workers-query.dto';
import { WorkerAktSverkaTransactionsQueryDto } from '../dto/worker-akt-sverka-transactions-query.dto';
import { PaginationResult } from '@common/utils/pagination.util';
import {
  listWorkerAktSverkaWorkers,
} from './worker-akt-sverka.list.helper';
import {
  findWorkerAktSverkaById,
  type WorkerListItem,
} from './worker-akt-sverka.worker.helper';
import {
  getWorkerAktSverkaTransactions,
  type WorkerTransactionItem,
} from './worker-akt-sverka.transactions.helper';

@Injectable()
export class WorkerAktSverkaService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async listWorkers(
    query: WorkerAktSverkaWorkersQueryDto,
  ): Promise<PaginationResult<WorkerListItem>> {
    return listWorkerAktSverkaWorkers({ dataSource: this.dataSource, query });
  }

  async getWorkerTransactions(
    employeeId: number,
    query: WorkerAktSverkaTransactionsQueryDto,
  ): Promise<{
    worker: WorkerListItem;
    transactions: WorkerTransactionItem[];
  }> {
    if (!Number.isInteger(employeeId) || employeeId <= 0) {
      throw new BadRequestException('employeeId musbat integer bo‘lishi shart');
    }

    const worker = await this.findWorkerById(employeeId);
    if (!worker) {
      throw new NotFoundException('Hodim topilmadi');
    }

    return {
      worker,
      transactions: await getWorkerAktSverkaTransactions({
        dataSource: this.dataSource,
        employeeId,
        query,
      }),
    };
  }

  private async findWorkerById(
    employeeId: number,
  ): Promise<WorkerListItem | null> {
    return findWorkerAktSverkaById({ dataSource: this.dataSource, employeeId });
  }
}
