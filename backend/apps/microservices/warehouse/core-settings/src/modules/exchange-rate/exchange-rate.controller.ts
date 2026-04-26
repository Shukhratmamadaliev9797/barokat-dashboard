import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
  Req,
} from '@nestjs/common';
import { Public } from '@access-control/index';
import { ApiBody, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ExchangeRateHistoryQueryDto } from './dto/exchange-rate-history-query.dto';
import {
  ExchangeRateHistoryListResponseDto,
  ExchangeRateResponseDto,
} from './dto/exchange-rate-response.dto';
import { ExchangeRateQueryDto } from './dto/exchange-rate-query.dto';
import { UpdateCurrentExchangeRateDto } from './dto/update-current-exchange-rate.dto';
import { ExchangeRateService } from './services/exchange-rate.service';

type RequestUser = {
  id?: number | string;
  username?: string;
  role?: {
    name?: string;
  } | null;
};

@ApiTags('Exchange Rates')
@Controller('api/exchange-rates')
export class ExchangeRateController {
  constructor(private readonly service: ExchangeRateService) {}

  @Get('current')
  @Public()
  @ApiOperation({ summary: 'Get current global exchange rate' })
  @ApiOkResponse({ type: ExchangeRateResponseDto })
  getCurrent(
    @Query() query: ExchangeRateQueryDto,
  ): Promise<ExchangeRateResponseDto> {
    return this.service.getCurrent(query.baseCurrency, query.quoteCurrency);
  }

  @Patch('current')
  @ApiOperation({ summary: 'Update current global exchange rate' })
  @ApiBody({ type: UpdateCurrentExchangeRateDto })
  @ApiOkResponse({ type: ExchangeRateResponseDto })
  updateCurrent(
    @Body() dto: UpdateCurrentExchangeRateDto,
    @Req() req: { user?: RequestUser },
    @Query() query: ExchangeRateQueryDto,
  ): Promise<ExchangeRateResponseDto> {
    return this.service.updateCurrent({
      userId: String(req.user?.id ?? 'system'),
      username: req.user?.username,
      roleName: req.user?.role?.name,
      rate: dto.rate,
      baseCurrency: query.baseCurrency,
      quoteCurrency: query.quoteCurrency,
    });
  }

  @Get('history')
  @ApiOperation({ summary: 'Get exchange rate history' })
  @ApiOkResponse({ type: ExchangeRateHistoryListResponseDto })
  getHistory(
    @Query() query: ExchangeRateHistoryQueryDto,
  ): Promise<ExchangeRateHistoryListResponseDto> {
    return this.service.getHistory(query);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete exchange rate by id' })
  @ApiOkResponse({ type: ExchangeRateResponseDto })
  removeById(
    @Param('id') id: string,
    @Req() req: { user?: RequestUser },
  ): Promise<ExchangeRateResponseDto> {
    return this.service.removeById({
      id: Number(id),
      userId: String(req.user?.id ?? 'system'),
      username: req.user?.username,
      roleName: req.user?.role?.name,
    });
  }
}
