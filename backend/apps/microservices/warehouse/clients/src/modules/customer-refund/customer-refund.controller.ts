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
import { CreateCustomerRefundDto } from './dto/create-customer-refund.dto';
import { CustomerRefundQueryDto } from './dto/customer-refund-query.dto';
import {
  CustomerRefundListResponseDto,
  CustomerRefundResponseDto,
} from './dto/customer-refund-response.dto';
import { UpdateCustomerRefundDto } from './dto/update-customer-refund.dto';
import { CustomerRefundService } from './services/customer-refund.service';
import { toCustomerRefundResponse } from './transformers/customer-refund.transformer';

@ApiTags('Customer Refunds')
@ApiBearerAuth('access-token')
@Controller('api/customer-refunds')
export class CustomerRefundController {
  constructor(private readonly service: CustomerRefundService) {}

  @Get()
  @ApiOperation({ summary: 'List customer additional payment documents' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'clientId', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiResponse({ status: 200, type: CustomerRefundListResponseDto })
  @ModulePermissions({ module: 'clients', action: 'read' })
  findAll(
    @Query() query: CustomerRefundQueryDto,
  ): Promise<CustomerRefundListResponseDto> {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get customer additional payment by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: CustomerRefundResponseDto })
  @ModulePermissions({ module: 'clients', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CustomerRefundResponseDto> {
    return toCustomerRefundResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({
    summary: 'Create customer additional payment and post debit to akt-sverka',
  })
  @ApiBody({ type: CreateCustomerRefundDto })
  @ApiResponse({ status: 201, type: CustomerRefundResponseDto })
  @ModulePermissions({ module: 'clients', action: 'create' })
  async create(
    @Body() dto: CreateCustomerRefundDto,
  ): Promise<CustomerRefundResponseDto> {
    return toCustomerRefundResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update customer additional payment by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateCustomerRefundDto })
  @ApiResponse({ status: 200, type: CustomerRefundResponseDto })
  @ModulePermissions({ module: 'clients', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCustomerRefundDto,
  ): Promise<CustomerRefundResponseDto> {
    return toCustomerRefundResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete customer additional payment by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'clients', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
