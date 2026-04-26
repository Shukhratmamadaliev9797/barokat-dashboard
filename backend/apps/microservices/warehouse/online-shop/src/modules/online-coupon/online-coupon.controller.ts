import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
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
import { CreateOnlineCouponDto } from './dto/create-online-coupon.dto';
import { ListOnlineCouponDto } from './dto/list-online-coupon.dto';
import { OnlineCouponResolveResponseDto } from './dto/online-coupon-resolve-response.dto';
import { OnlineCouponResponseDto } from './dto/online-coupon-response.dto';
import { ResolveOnlineCouponDto } from './dto/resolve-online-coupon.dto';
import { UpdateOnlineCouponDto } from './dto/update-online-coupon.dto';
import { OnlineCouponService } from './services/online-coupon.service';
import { toOnlineCouponResponse } from './transformers/online-coupon.transformer';

@ApiTags('Online Coupons')
@ApiBearerAuth('access-token')
@Controller('api/online-coupons')
export class OnlineCouponController {
  constructor(private readonly service: OnlineCouponService) {}

  @Get('public/resolve')
  @Public()
  @ApiOperation({ summary: 'Resolve coupon for checkout (public)' })
  @ApiQuery({ name: 'code', type: String, required: true })
  @ApiQuery({ name: 'subtotal', type: Number, required: true })
  @ApiQuery({ name: 'deliveryFee', type: Number, required: false })
  @ApiQuery({ name: 'clientId', type: Number, required: false })
  @ApiQuery({ name: 'phone', type: String, required: false })
  @ApiQuery({ name: 'email', type: String, required: false })
  @ApiResponse({ status: 200, type: OnlineCouponResolveResponseDto })
  async resolvePublic(
    @Query() query: ResolveOnlineCouponDto,
  ): Promise<OnlineCouponResolveResponseDto> {
    const resolved = await this.service.resolvePublic(query);
    return {
      valid: resolved.valid,
      reason: resolved.reason,
      coupon: resolved.coupon ? toOnlineCouponResponse(resolved.coupon) : null,
      subtotal: resolved.subtotal,
      deliveryFee: resolved.deliveryFee,
      totalBeforeCoupon: resolved.totalBeforeCoupon,
      discountAmount: resolved.discountAmount,
      finalTotal: resolved.finalTotal,
    };
  }

  @Get()
  @ApiOperation({ summary: 'List coupons (admin)' })
  @ApiResponse({ status: 200, type: OnlineCouponResponseDto, isArray: true })
  @ModulePermissions({ module: 'online-coupons', action: 'read' })
  async findAll(@Query() query: ListOnlineCouponDto): Promise<OnlineCouponResponseDto[]> {
    return (await this.service.findAll(query)).map((item) =>
      toOnlineCouponResponse(item),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get coupon by id (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: OnlineCouponResponseDto })
  @ModulePermissions({ module: 'online-coupons', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineCouponResponseDto> {
    return toOnlineCouponResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create coupon (admin)' })
  @ApiBody({ type: CreateOnlineCouponDto })
  @ApiResponse({ status: 201, type: OnlineCouponResponseDto })
  @ModulePermissions({ module: 'online-coupons', action: 'create' })
  async create(
    @Body() dto: CreateOnlineCouponDto,
  ): Promise<OnlineCouponResponseDto> {
    return toOnlineCouponResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update coupon (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateOnlineCouponDto })
  @ApiResponse({ status: 200, type: OnlineCouponResponseDto })
  @ModulePermissions({ module: 'online-coupons', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOnlineCouponDto,
  ): Promise<OnlineCouponResponseDto> {
    return toOnlineCouponResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hard-delete coupon (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'online-coupons', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
