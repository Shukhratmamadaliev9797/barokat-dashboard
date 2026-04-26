import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import {
  OnlineAktSverkaClientsQueryDto,
  OnlineAktSverkaTransactionsQueryDto,
} from './dto/online-akt-sverka-query.dto';
import { OnlineAktSverkaService } from './services/online-akt-sverka.service';

@ApiTags('Online Akt-sverka')
@ApiBearerAuth('access-token')
@Controller('api/online-akt-sverka')
export class OnlineAktSverkaController {
  constructor(private readonly service: OnlineAktSverkaService) {}

  @Get('clients')
  @ApiOperation({ summary: 'Get online clients with akt-sverka balances' })
  @ModulePermissions({ module: 'online-orders', action: 'read' })
  getClients(@Query() query: OnlineAktSverkaClientsQueryDto) {
    return this.service.getClients(query.search);
  }

  @Get('clients/:id')
  @ApiOperation({ summary: 'Get online client akt-sverka transaction ledger' })
  @ModulePermissions({ module: 'online-orders', action: 'read' })
  getClientTransactions(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: OnlineAktSverkaTransactionsQueryDto,
  ) {
    return this.service.getClientTransactions(id, query.dateFrom, query.dateTo);
  }
}

