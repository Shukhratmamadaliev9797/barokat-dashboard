import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import { CreateOnlineOrderDto } from './dto/create-online-order.dto';
import {
  CancelOnlineOrderDto,
  DeliverOnlineOrderDto,
  ConfirmOnlineOrderPaymentDto,
  RejectOnlineOrderDto,
  RequestOnlineOrderPaymentDto,
} from './dto/update-online-order-status.dto';
import {
  OnlineOrderResponseDto,
} from './dto/online-order-response.dto';
import {
  OnlineSavedCardResponseDto,
  UpsertOnlineSavedCardDto,
} from './dto/online-saved-card.dto';
import {
  ONLINE_ORDER_STATUSES,
  type OnlineOrderStatus,
} from './entities/online-order.entity';
import { OnlineOrderService } from './services/online-order.service';
@ApiTags('Online Orders')
@ApiBearerAuth('access-token')
@Controller('api/online-orders')
export class OnlineOrderController {
  constructor(private readonly service: OnlineOrderService) {}
  @Post('public/create')
  @Public()
  @ApiOperation({ summary: 'Public checkout order create' })
  @ApiBody({ type: CreateOnlineOrderDto })
  @ApiResponse({ status: 201, type: OnlineOrderResponseDto })
  createPublic(
    @Body() dto: CreateOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    return this.service.create(dto);
  }
  @Post('public/:id/request-payment')
  @Public()
  @ApiOperation({ summary: 'Open payment step after warehouse checked order' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RequestOnlineOrderPaymentDto })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto })
  requestPayment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RequestOnlineOrderPaymentDto,
  ): Promise<OnlineOrderResponseDto> {
    return this.service.requestPayment(id, dto);
  }
  @Post('public/:id/confirm-payment')
  @Public()
  @ApiOperation({ summary: 'Confirm payment and move order to sold' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ConfirmOnlineOrderPaymentDto })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto })
  confirmPayment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ConfirmOnlineOrderPaymentDto,
  ): Promise<OnlineOrderResponseDto> {
    return this.service.confirmPayment(id, dto);
  }
  @Post('public/:id/cancel')
  @Public()
  @ApiOperation({ summary: 'Cancel order from user side before sold' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CancelOnlineOrderDto })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto })
  cancelPublic(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CancelOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    return this.service.cancel(id, dto);
  }
  @Get('public/client/:clientId')
  @Public()
  @ApiOperation({ summary: 'List online orders by online client id (public)' })
  @ApiParam({ name: 'clientId', type: Number })
  @ApiQuery({ name: 'phone', required: false, type: String })
  @ApiQuery({ name: 'email', required: false, type: String })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto, isArray: true })
  findPublicByClient(
    @Param('clientId', ParseIntPipe) clientId: number,
    @Query('phone') phone?: string,
    @Query('email') email?: string,
  ): Promise<OnlineOrderResponseDto[]> {
    return this.service.findByClient(clientId, { phone, email });
  }

  @Get('public/client/:clientId/saved-cards')
  @Public()
  @ApiOperation({ summary: 'List saved payment cards by online client id' })
  @ApiParam({ name: 'clientId', type: Number })
  @ApiResponse({ status: 200, type: OnlineSavedCardResponseDto, isArray: true })
  listSavedCards(
    @Param('clientId', ParseIntPipe) clientId: number,
  ): Promise<OnlineSavedCardResponseDto[]> {
    return this.service.listSavedCards(clientId);
  }

  @Post('public/client/:clientId/saved-cards')
  @Public()
  @ApiOperation({ summary: 'Save payment card for online client' })
  @ApiParam({ name: 'clientId', type: Number })
  @ApiBody({ type: UpsertOnlineSavedCardDto })
  @ApiResponse({ status: 201, type: OnlineSavedCardResponseDto })
  saveCard(
    @Param('clientId', ParseIntPipe) clientId: number,
    @Body() dto: UpsertOnlineSavedCardDto,
  ): Promise<OnlineSavedCardResponseDto> {
    return this.service.upsertSavedCard(clientId, dto);
  }

  @Delete('public/client/:clientId/saved-cards/:cardId')
  @Public()
  @ApiOperation({ summary: 'Delete saved payment card for online client' })
  @ApiParam({ name: 'clientId', type: Number })
  @ApiParam({ name: 'cardId', type: Number })
  @ApiResponse({ status: 200, schema: { example: { success: true } } })
  async deleteSavedCard(
    @Param('clientId', ParseIntPipe) clientId: number,
    @Param('cardId', ParseIntPipe) cardId: number,
  ): Promise<{ success: true }> {
    await this.service.deleteSavedCard(clientId, cardId);
    return { success: true };
  }
  @Get()
  @ApiOperation({ summary: 'List online orders (admin)' })
  @ApiQuery({ name: 'status', required: false, enum: ONLINE_ORDER_STATUSES })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto, isArray: true })
  @ModulePermissions({ module: 'online-orders', action: 'read' })
  findAll(
    @Query('status') status?: OnlineOrderStatus,
  ): Promise<OnlineOrderResponseDto[]> {
    return this.service.findAll(status);
  }
  @Get(':id')
  @ApiOperation({ summary: 'Get online order by ID (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto })
  @ModulePermissions({ module: 'online-orders', action: 'read' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineOrderResponseDto> {
    return this.service.findOne(id);
  }
  @Post(':id/check')
  @ApiOperation({ summary: 'Warehouse check order and allow payment' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto })
  @ModulePermissions({ module: 'online-orders', action: 'confirm' })
  markChecked(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<OnlineOrderResponseDto> {
    const actor = String(req.user?.id ?? 'system');
    return this.service.markChecked(id, actor);
  }
  @Post(':id/reject')
  @ApiOperation({ summary: 'Reject order from warehouse side' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RejectOnlineOrderDto })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto })
  @ModulePermissions({ module: 'online-orders', action: 'update' })
  reject(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RejectOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    return this.service.reject(id, dto);
  }
  @Post(':id/deliver')
  @ApiOperation({ summary: 'Mark paid order as delivered' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: DeliverOnlineOrderDto })
  @ApiResponse({ status: 200, type: OnlineOrderResponseDto })
  @ModulePermissions({ module: 'online-orders', action: 'update' })
  deliver(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: DeliverOnlineOrderDto,
  ): Promise<OnlineOrderResponseDto> {
    return this.service.markDelivered(id, dto);
  }
  @Post(':id/archive')
  @ApiOperation({ summary: 'Archive failed/cancelled/returned order' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, schema: { example: { success: true } } })
  @ModulePermissions({ module: 'online-orders', action: 'update' })
  async archive(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<{ success: true }> {
    const actor = String(req.user?.id ?? 'system');
    await this.service.archive(id, actor);
    return { success: true };
  }
}
