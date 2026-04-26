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
import { BranchBalanceResponseDto } from './dto/branch-balance-response.dto';
import { BranchPaymentQueryDto } from './dto/branch-payment-query.dto';
import {
  BranchPaymentItemDto,
  BranchPaymentListResponseDto,
} from './dto/branch-payment-response.dto';
import { CreateBranchPaymentDto } from './dto/create-branch-payment.dto';
import { UpdateBranchPaymentDto } from './dto/update-branch-payment.dto';
import { BranchService } from './services/branch.service';

@ApiTags('Branch Payments')
@ApiBearerAuth('access-token')
@Controller('api/branches')
export class BranchPaymentsController {
  constructor(private readonly service: BranchService) {}

  @Get('payments/list')
  @ApiOperation({ summary: 'List branch payments' })
  @ApiResponse({ status: 200, type: BranchPaymentListResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  listPayments(
    @Query() query: BranchPaymentQueryDto,
  ): Promise<BranchPaymentListResponseDto> {
    return this.service.listPayments(query);
  }

  @Get('payments')
  @ApiOperation({ summary: 'List branch payments (alias)' })
  @ApiResponse({ status: 200, type: BranchPaymentListResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  listPaymentsAlias(
    @Query() query: BranchPaymentQueryDto,
  ): Promise<BranchPaymentListResponseDto> {
    return this.service.listPayments(query);
  }

  @Post('payments')
  @ApiOperation({ summary: 'Create branch payment (decreases branch debt)' })
  @ApiBody({ type: CreateBranchPaymentDto })
  @ApiResponse({ status: 201, type: BranchPaymentItemDto })
  @ModulePermissions({ module: 'branches', action: 'create' })
  createPayment(
    @Body() dto: CreateBranchPaymentDto,
  ): Promise<BranchPaymentItemDto> {
    return this.service.createPayment(dto);
  }

  @Delete('payments/:id')
  @ApiOperation({ summary: 'Delete branch payment by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'branches', action: 'delete' })
  async removePayment(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.removePayment(id);
  }

  @Patch('payments/:id')
  @ApiOperation({
    summary: 'Edit branch payment via reversal and recreated payment',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateBranchPaymentDto })
  @ApiResponse({ status: 200, type: BranchPaymentItemDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  updatePayment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBranchPaymentDto,
  ): Promise<BranchPaymentItemDto> {
    return this.service.updatePayment(id, dto);
  }

  @Get(':id/balance')
  @ApiOperation({ summary: 'Get branch financial balance by currencies' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchBalanceResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  getBalance(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BranchBalanceResponseDto> {
    return this.service.getBalance(id);
  }
}
