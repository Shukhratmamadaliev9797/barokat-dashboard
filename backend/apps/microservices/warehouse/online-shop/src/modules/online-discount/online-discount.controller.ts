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
import { CreateOnlineDiscountDto } from './dto/create-online-discount.dto';
import { ListOnlineDiscountDto } from './dto/list-online-discount.dto';
import { OnlineDiscountResolveResponseDto } from './dto/online-discount-resolve-response.dto';
import { OnlineDiscountResponseDto } from './dto/online-discount-response.dto';
import { ResolveOnlineDiscountDto } from './dto/resolve-online-discount.dto';
import { UpdateOnlineDiscountDto } from './dto/update-online-discount.dto';
import { OnlineDiscountService } from './services/online-discount.service';
import { toOnlineDiscountResponse } from './transformers/online-discount.transformer';

@ApiTags('Online Discounts')
@ApiBearerAuth('access-token')
@Controller('api/online-discounts')
export class OnlineDiscountController {
  constructor(private readonly service: OnlineDiscountService) {}

  @Get('public/active/:bookVariantId')
  @Public()
  @ApiOperation({ summary: 'Get active discount for variant (public)' })
  @ApiParam({ name: 'bookVariantId', type: Number })
  @ApiResponse({ status: 200, type: OnlineDiscountResponseDto })
  async findActiveForVariant(
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
  ): Promise<OnlineDiscountResponseDto | null> {
    const resolved = await this.service.resolveActive({ bookVariantId });
    return resolved.discount
      ? toOnlineDiscountResponse(
          resolved.discount.entity,
          resolved.discount.bookVariantIds,
        )
      : null;
  }

  @Get('public/resolve')
  @Public()
  @ApiOperation({ summary: 'Resolve active discount and calculate final price (public)' })
  @ApiQuery({ name: 'bookVariantId', type: Number, required: true })
  @ApiQuery({ name: 'basePrice', type: Number, required: false })
  @ApiResponse({ status: 200, type: OnlineDiscountResolveResponseDto })
  async resolvePublic(
    @Query() query: ResolveOnlineDiscountDto,
  ): Promise<OnlineDiscountResolveResponseDto> {
    const resolved = await this.service.resolveActive(query);
    return {
      discount: resolved.discount
        ? toOnlineDiscountResponse(
            resolved.discount.entity,
            resolved.discount.bookVariantIds,
          )
        : null,
      originalPrice: resolved.originalPrice,
      finalPrice: resolved.finalPrice,
      discountAmount: resolved.discountAmount,
      discountPercent: resolved.discountPercent,
    };
  }

  @Get()
  @ApiOperation({ summary: 'List discounts (admin)' })
  @ApiResponse({ status: 200, type: OnlineDiscountResponseDto, isArray: true })
  @ModulePermissions({ module: 'online-discounts', action: 'read' })
  async findAll(
    @Query() query: ListOnlineDiscountDto,
  ): Promise<OnlineDiscountResponseDto[]> {
    return (await this.service.findAll(query)).map((item) =>
      toOnlineDiscountResponse(item.entity, item.bookVariantIds),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get discount by id (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: OnlineDiscountResponseDto })
  @ModulePermissions({ module: 'online-discounts', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineDiscountResponseDto> {
    const item = await this.service.findOne(id);
    return toOnlineDiscountResponse(item.entity, item.bookVariantIds);
  }

  @Post()
  @ApiOperation({ summary: 'Create discount (admin)' })
  @ApiBody({ type: CreateOnlineDiscountDto })
  @ApiResponse({ status: 201, type: OnlineDiscountResponseDto })
  @ModulePermissions({ module: 'online-discounts', action: 'create' })
  async create(
    @Body() dto: CreateOnlineDiscountDto,
  ): Promise<OnlineDiscountResponseDto> {
    const item = await this.service.create(dto);
    return toOnlineDiscountResponse(item.entity, item.bookVariantIds);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update discount (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateOnlineDiscountDto })
  @ApiResponse({ status: 200, type: OnlineDiscountResponseDto })
  @ModulePermissions({ module: 'online-discounts', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOnlineDiscountDto,
  ): Promise<OnlineDiscountResponseDto> {
    const item = await this.service.update(id, dto);
    return toOnlineDiscountResponse(item.entity, item.bookVariantIds);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hard-delete discount (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'online-discounts', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
