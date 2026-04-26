import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { PaginationResult } from '@common/utils/pagination.util';
import { WorkerAktSverkaWorkersQueryDto } from './dto/worker-akt-sverka-workers-query.dto';
import { WorkerAktSverkaTransactionsQueryDto } from './dto/worker-akt-sverka-transactions-query.dto';
import { WorkerAktSverkaService } from './services/worker-akt-sverka.service';

@ApiTags('Worker akt-sverka')
@Controller('api/worker-akt-sverka')
export class WorkerAktSverkaController {
  constructor(private readonly service: WorkerAktSverkaService) {}

  @Get('workers')
  @ApiResponse({ status: 200 })
  @ModulePermissions({ module: 'worker-akt-sverka', action: 'read' })
  listWorkers(
    @Query() query: WorkerAktSverkaWorkersQueryDto,
  ): Promise<PaginationResult<Record<string, unknown>>> {
    return this.service.listWorkers(query) as Promise<
      PaginationResult<Record<string, unknown>>
    >;
  }

  @Get('workers/:employeeId')
  @ApiParam({ name: 'employeeId', required: true })
  @ApiResponse({ status: 200 })
  @ModulePermissions({ module: 'worker-akt-sverka', action: 'read' })
  getWorkerTransactions(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @Query() query: WorkerAktSverkaTransactionsQueryDto,
  ) {
    return this.service.getWorkerTransactions(employeeId, query);
  }
}
