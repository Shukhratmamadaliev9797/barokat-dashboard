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
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { FinancialTransactionResponseDto } from '../financial-transaction/dto/financial-transaction-response.dto';
import { toFinancialTransactionResponse } from '../financial-transaction/transformers/financial-transaction.transformer';
import { CreateSupplierPaymentDto } from './dto/create-supplier-payment.dto';
import { SupplierPaymentListResponseDto } from './dto/supplier-payment-list-response.dto';
import { SupplierPaymentQueryDto } from './dto/supplier-payment-query.dto';
import { UpdateSupplierPaymentDto } from './dto/update-supplier-payment.dto';
import { SupplierService } from './services/supplier.service';

@ApiTags('Suppliers')
@ApiBearerAuth('access-token')
@Controller('api/suppliers')
export class SupplierPaymentController {
  constructor(private readonly service: SupplierService) {}

  @Get('ledger/payments')
  @ApiOperation({ summary: 'List supplier payments' })
  @ApiResponse({ status: 200, type: SupplierPaymentListResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async listPayments(
    @Query() query: SupplierPaymentQueryDto,
  ): Promise<SupplierPaymentListResponseDto> {
    return this.service.listPayments(query);
  }

  @Post(':id/payments')
  @ApiOperation({ summary: 'Create supplier payment ledger entry' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: CreateSupplierPaymentDto })
  @ApiResponse({ status: 201, type: FinancialTransactionResponseDto })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'update' })
  async createPayment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateSupplierPaymentDto,
  ): Promise<FinancialTransactionResponseDto> {
    return toFinancialTransactionResponse(await this.service.createPayment(id, dto));
  }

  @Patch('payments/:paymentId')
  @ApiOperation({ summary: 'Edit supplier payment via hard delete and recreate' })
  @ApiParam({ name: 'paymentId', required: true, type: Number })
  @ApiBody({ type: UpdateSupplierPaymentDto })
  @ApiResponse({ status: 200, type: FinancialTransactionResponseDto })
  @ApiResponse({ status: 404, description: 'Supplier payment not found' })
  @ModulePermissions({ module: 'suppliers', action: 'update' })
  async updatePayment(
    @Param('paymentId', ParseIntPipe) paymentId: number,
    @Body() dto: UpdateSupplierPaymentDto,
  ): Promise<FinancialTransactionResponseDto> {
    return toFinancialTransactionResponse(
      await this.service.updatePayment(paymentId, dto),
    );
  }

  @Delete('payments/:paymentId')
  @ApiOperation({ summary: 'Hard delete supplier payment ledger entry' })
  @ApiParam({ name: 'paymentId', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Supplier payment not found' })
  @ModulePermissions({ module: 'suppliers', action: 'delete' })
  async deletePayment(
    @Param('paymentId', ParseIntPipe) paymentId: number,
  ): Promise<void> {
    await this.service.deletePayment(paymentId);
  }
}
