import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import {
  OnlineOrderRefundResponseDto,
  PublicOnlineOrderRefundIdentityDto,
  ProcessOnlineOrderRefundDto,
  RequestPublicOnlineOrderRefundDto,
  RequestOnlineOrderRefundDto,
} from './dto/refund-online-order.dto';
import { OnlineOrderService } from './services/online-order.service';

@ApiTags('Online Orders')
@ApiBearerAuth('access-token')
@Controller('api/online-orders')
export class OnlineOrderRefundController {
  constructor(private readonly service: OnlineOrderService) {}

  @Post('public/:id/refunds/request')
  @Public()
  @ApiOperation({
    summary: 'Create refund request from customer side for paid/delivered order',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RequestPublicOnlineOrderRefundDto })
  @ApiResponse({ status: 201, type: OnlineOrderRefundResponseDto })
  requestRefundPublic(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RequestPublicOnlineOrderRefundDto,
  ): Promise<OnlineOrderRefundResponseDto> {
    return this.service.requestRefundPublic(id, dto);
  }

  @Post(':id/refunds/request')
  @ApiOperation({ summary: 'Create refund request for paid/delivered order' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RequestOnlineOrderRefundDto })
  @ApiResponse({ status: 201, type: OnlineOrderRefundResponseDto })
  @ModulePermissions({ module: 'online-orders', action: 'update' })
  requestRefund(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RequestOnlineOrderRefundDto,
  ): Promise<OnlineOrderRefundResponseDto> {
    return this.service.requestRefund(id, dto);
  }

  @Post(':id/refunds/:refundId/process')
  @ApiOperation({ summary: 'Process refund request (simulate provider call)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'refundId', type: Number })
  @ApiBody({ type: ProcessOnlineOrderRefundDto })
  @ApiResponse({ status: 200, type: OnlineOrderRefundResponseDto })
  @ModulePermissions({ module: 'online-orders', action: 'update' })
  processRefund(
    @Param('id', ParseIntPipe) id: number,
    @Param('refundId', ParseIntPipe) refundId: number,
    @Body() dto: ProcessOnlineOrderRefundDto,
  ): Promise<OnlineOrderRefundResponseDto> {
    return this.service.processRefund(id, refundId, dto);
  }

  @Get(':id/refunds')
  @ApiOperation({ summary: 'List refunds by order id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    type: OnlineOrderRefundResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'online-orders', action: 'read' })
  listRefunds(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineOrderRefundResponseDto[]> {
    return this.service.listRefunds(id);
  }

  @Get('public/:id/refunds')
  @Public()
  @ApiOperation({ summary: 'List refunds by order id for order owner' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    type: OnlineOrderRefundResponseDto,
    isArray: true,
  })
  listRefundsPublic(
    @Param('id', ParseIntPipe) id: number,
    @Query() identity: PublicOnlineOrderRefundIdentityDto,
  ): Promise<OnlineOrderRefundResponseDto[]> {
    return this.service.listRefundsPublic(id, identity);
  }
}
