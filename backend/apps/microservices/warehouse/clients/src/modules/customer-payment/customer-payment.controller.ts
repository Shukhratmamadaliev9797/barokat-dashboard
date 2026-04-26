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
import { CreateCustomerPaymentDto } from './dto/create-customer-payment.dto';
import { CustomerPaymentQueryDto } from './dto/customer-payment-query.dto';
import {
  CustomerPaymentListResponseDto,
  CustomerPaymentResponseDto,
} from './dto/customer-payment-response.dto';
import { UpdateCustomerPaymentDto } from './dto/update-customer-payment.dto';
import { CustomerPaymentService } from './services/customer-payment.service';
import { toCustomerPaymentResponse } from './transformers/customer-payment.transformer';

@ApiTags('Customer Payments')
@ApiBearerAuth('access-token')
@Controller('api/customer-payments')
export class CustomerPaymentController {
  constructor(private readonly service: CustomerPaymentService) {}

  @Get()
  @ApiOperation({ summary: 'List customer payment documents' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'clientId', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiResponse({ status: 200, type: CustomerPaymentListResponseDto })
  @ModulePermissions({ module: 'clients', action: 'read' })
  findAll(
    @Query() query: CustomerPaymentQueryDto,
  ): Promise<CustomerPaymentListResponseDto> {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get customer payment by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: CustomerPaymentResponseDto })
  @ModulePermissions({ module: 'clients', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CustomerPaymentResponseDto> {
    return toCustomerPaymentResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({
    summary: 'Create customer payment and post credit to akt-sverka',
  })
  @ApiBody({ type: CreateCustomerPaymentDto })
  @ApiResponse({ status: 201, type: CustomerPaymentResponseDto })
  @ModulePermissions({ module: 'clients', action: 'create' })
  async create(
    @Body() dto: CreateCustomerPaymentDto,
  ): Promise<CustomerPaymentResponseDto> {
    return toCustomerPaymentResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update customer payment by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateCustomerPaymentDto })
  @ApiResponse({ status: 200, type: CustomerPaymentResponseDto })
  @ModulePermissions({ module: 'clients', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCustomerPaymentDto,
  ): Promise<CustomerPaymentResponseDto> {
    return toCustomerPaymentResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete customer payment by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'clients', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
