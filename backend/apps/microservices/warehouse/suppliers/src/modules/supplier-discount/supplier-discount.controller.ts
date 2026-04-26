import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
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
import { CreateSupplierDiscountDto } from './dto/create-supplier-discount.dto';
import { SupplierDiscountQueryDto } from './dto/supplier-discount-query.dto';
import {
  SupplierDiscountListResponseDto,
  SupplierDiscountResponseDto,
} from './dto/supplier-discount-response.dto';
import { SupplierDiscountService } from './services/supplier-discount.service';
import { toSupplierDiscountResponse } from './transformers/supplier-discount.transformer';

@ApiTags('Supplier Discounts')
@ApiBearerAuth('access-token')
@Controller('api/supplier-discounts')
export class SupplierDiscountController {
  constructor(private readonly service: SupplierDiscountService) {}

  @Get()
  @ApiOperation({ summary: 'List supplier discount documents' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'supplierId', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiResponse({ status: 200, type: SupplierDiscountListResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  findAll(@Query() query: SupplierDiscountQueryDto): Promise<SupplierDiscountListResponseDto> {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get supplier discount by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: SupplierDiscountResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<SupplierDiscountResponseDto> {
    return toSupplierDiscountResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create supplier discount document (auto-confirmed)' })
  @ApiBody({ type: CreateSupplierDiscountDto })
  @ApiResponse({ status: 201, type: SupplierDiscountResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'create' })
  async create(
    @Body() dto: CreateSupplierDiscountDto,
    @Req()
    req: { user?: { id?: number | string; username?: string; name?: string; surname?: string } },
  ): Promise<SupplierDiscountResponseDto> {
    const fullName = [req.user?.name, req.user?.surname]
      .map((item) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');
    const actor =
      fullName ||
      String(req.user?.username ?? '').trim() ||
      String(req.user?.id ?? '').trim() ||
      'system';
    return toSupplierDiscountResponse(await this.service.create(dto, actor));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update supplier discount (hard-rewrite)' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: CreateSupplierDiscountDto })
  @ApiResponse({ status: 200, type: SupplierDiscountResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateSupplierDiscountDto,
    @Req()
    req: {
      user?: { id?: number | string; username?: string; name?: string; surname?: string };
    },
  ): Promise<SupplierDiscountResponseDto> {
    const fullName = [req.user?.name, req.user?.surname]
      .map((item) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');
    const actor =
      fullName ||
      String(req.user?.username ?? '').trim() ||
      String(req.user?.id ?? '').trim() ||
      'system';
    return toSupplierDiscountResponse(await this.service.update(id, dto, actor));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hard delete supplier discount' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, schema: { example: { success: true } } })
  @ModulePermissions({ module: 'suppliers', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<{ success: true }> {
    await this.service.remove(id);
    return { success: true };
  }
}
