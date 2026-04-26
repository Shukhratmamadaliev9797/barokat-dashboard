import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  ParseIntPipe,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CashFlowQueryDto } from './dto/cash-flow-query.dto';
import {
  CashFlowListResponseDto,
  CashFlowResponseDto,
} from './dto/cash-flow-response.dto';
import { CreateCashFlowDto } from './dto/create-cash-flow.dto';
import { UpdateCashFlowDto } from './dto/update-cash-flow.dto';
import { CashFlowService } from './services/cash-flow.service';
import {
  toCashFlowListResponse,
  toCashFlowResponse,
} from './transformers/cash-flow.transformer';

type CashFlowActor = {
  id?: number | string;
  username?: string;
  name?: string;
  surname?: string;
};

@ApiTags('Cash Flow')
@ApiBearerAuth('access-token')
@Controller('api/cash-flows')
export class CashFlowController {
  constructor(private readonly service: CashFlowService) {}

  @Get()
  @ApiOperation({ summary: 'List cash flow documents' })
  @ApiOkResponse({ type: CashFlowListResponseDto })
  @ModulePermissions({ module: 'financial-transactions', action: 'read' })
  async findAll(
    @Query() query: CashFlowQueryDto,
  ): Promise<CashFlowListResponseDto> {
    const page = await this.service.findAll(query);
    return toCashFlowListResponse(
      page.results,
      page.count,
      page.page,
      page.limit,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get cash flow document by id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: CashFlowResponseDto })
  @ModulePermissions({ module: 'financial-transactions', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CashFlowResponseDto> {
    return toCashFlowResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create and confirm cash flow document (no draft)' })
  @ApiBody({ type: CreateCashFlowDto })
  @ApiOkResponse({ type: CashFlowResponseDto })
  @ModulePermissions({ module: 'financial-transactions', action: 'create' })
  async create(
    @Body() dto: CreateCashFlowDto,
    @Req() req: { user?: CashFlowActor },
  ): Promise<CashFlowResponseDto> {
    return toCashFlowResponse(await this.service.create(dto, req.user));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit cash flow document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateCashFlowDto })
  @ApiOkResponse({ type: CashFlowResponseDto })
  @ModulePermissions({ module: 'financial-transactions', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCashFlowDto,
    @Req() req: { user?: CashFlowActor },
  ): Promise<CashFlowResponseDto> {
    return toCashFlowResponse(await this.service.update(id, dto, req.user));
  }

  @Post(':id/cancel')
  @ApiOperation({
    summary: 'Cancel cash flow document (posts reversal entries)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: CashFlowResponseDto })
  @ModulePermissions({ module: 'financial-transactions', action: 'delete' })
  async cancel(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: CashFlowActor },
  ): Promise<CashFlowResponseDto> {
    return toCashFlowResponse(await this.service.cancel(id, req.user));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete cash flow document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ schema: { example: { success: true } } })
  @ModulePermissions({ module: 'financial-transactions', action: 'delete' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: CashFlowActor },
  ): Promise<{ success: true }> {
    await this.service.remove(id, req.user);
    return { success: true };
  }
}
