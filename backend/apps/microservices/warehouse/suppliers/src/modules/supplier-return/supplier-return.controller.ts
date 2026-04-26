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
import { CreateSupplierReturnDto } from './dto/create-supplier-return.dto';
import { UpdateSupplierReturnDto } from './dto/update-supplier-return.dto';
import { SupplierReturnQueryDto } from './dto/supplier-return-query.dto';
import {
  SupplierReturnListResponseDto,
  SupplierReturnResponseDto,
} from './dto/supplier-return-response.dto';
import { SupplierReturnService } from './services/supplier-return.service';
import { toSupplierReturnResponse } from './transformers/supplier-return.transformer';

@ApiTags('Supplier Returns')
@ApiBearerAuth('access-token')
@Controller('api/supplier-returns')
export class SupplierReturnController {
  constructor(private readonly service: SupplierReturnService) {}

  @Get()
  @ApiOperation({ summary: 'List supplier return documents' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'supplierId', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiResponse({ status: 200, type: SupplierReturnListResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  findAll(
    @Query() query: SupplierReturnQueryDto,
  ): Promise<SupplierReturnListResponseDto> {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get supplier return by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: SupplierReturnResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<SupplierReturnResponseDto> {
    return toSupplierReturnResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create supplier return document (auto-confirmed)' })
  @ApiBody({ type: CreateSupplierReturnDto })
  @ApiResponse({ status: 201, type: SupplierReturnResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'create' })
  async create(
    @Body() dto: CreateSupplierReturnDto,
    @Req()
    req: {
      user?: { id?: number | string; username?: string; name?: string; surname?: string };
    },
  ): Promise<SupplierReturnResponseDto> {
    const fullName = [req.user?.name, req.user?.surname]
      .map((item) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');
    const actor =
      fullName ||
      String(req.user?.username ?? '').trim() ||
      String(req.user?.id ?? '').trim() ||
      'system';
    return toSupplierReturnResponse(await this.service.create(dto, actor));
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update supplier return (hard-rewrite linked rows)',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateSupplierReturnDto })
  @ApiResponse({ status: 200, type: SupplierReturnResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSupplierReturnDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SupplierReturnResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toSupplierReturnResponse(await this.service.update(id, dto, userId));
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete supplier return and rollback stock/ledger if confirmed',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'suppliers', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
