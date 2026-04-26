import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { NetProfitQueryDto } from './dto/net-profit-query.dto';
import { NetProfitRowResponseDto } from './dto/net-profit-response.dto';
import { NetProfitService } from './services/net-profit.service';

@ApiTags('POS Net Profit')
@ApiBearerAuth('access-token')
@Controller('api/pos')
export class NetProfitController {
  constructor(private readonly service: NetProfitService) {}

  @Get('net-profit')
  @ApiOperation({ summary: 'Net profit rows by date range' })
  @ApiOkResponse({ type: NetProfitRowResponseDto, isArray: true })
  @ModulePermissions({ module: 'pos', action: 'read' })
  findAll(@Query() query: NetProfitQueryDto): Promise<NetProfitRowResponseDto[]> {
    return this.service.findAll(query);
  }
}

