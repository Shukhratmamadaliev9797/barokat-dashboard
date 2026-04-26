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
import { ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { AdvancePaymentService } from './services/advance-payment.service';
import { CreateAdvancePaymentDto } from './dto/create-advance-payment.dto';
import { AdvancePaymentResponseDto } from './dto/advance-payment-response.dto';
import { AdvancePaymentSummaryDto } from './dto/advance-payment-summary.dto';
import { AdvancePaymentListQueryDto } from './dto/advance-payment-list-query.dto';
import { PaginationResult } from '@common/utils/pagination.util';

@ApiTags('Advance payments')
@Controller('api/advance-payments')
export class AdvancePaymentController {
  constructor(private readonly advancePaymentService: AdvancePaymentService) {}

  @Post()
  @ApiBody({ type: CreateAdvancePaymentDto })
  @ApiResponse({ status: 201, type: AdvancePaymentResponseDto })
  @ModulePermissions({ module: 'advance-payments', action: 'create' })
  create(@Body() dto: CreateAdvancePaymentDto): Promise<AdvancePaymentResponseDto> {
    return this.advancePaymentService.create(dto);
  }

  @Get()
  @ApiResponse({ status: 200, type: AdvancePaymentResponseDto, isArray: true })
  @ModulePermissions({ module: 'advance-payments', action: 'read' })
  findAll(
    @Query() query: AdvancePaymentListQueryDto,
  ): Promise<PaginationResult<AdvancePaymentResponseDto>> {
    return this.advancePaymentService.findAll(query);
  }

  @Get('employee/:employeeId/summary')
  @ApiParam({ name: 'employeeId', required: true })
  @ApiResponse({ status: 200, type: AdvancePaymentSummaryDto })
  @ModulePermissions({ module: 'advance-payments', action: 'read' })
  getSummary(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @Query('at') at?: string,
  ): Promise<AdvancePaymentSummaryDto> {
    return this.advancePaymentService.getSummary(employeeId, at);
  }

  @Get('employee/:employeeId/cycles')
  @ApiParam({ name: 'employeeId', required: true })
  @ApiResponse({ status: 200 })
  @ModulePermissions({ module: 'advance-payments', action: 'read' })
  getCycles(@Param('employeeId', ParseIntPipe) employeeId: number) {
    return this.advancePaymentService.getEmployeeCycles(employeeId);
  }

  @Delete(':paymentId')
  @ApiParam({ name: 'paymentId', required: true })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'advance-payments', action: 'delete' })
  async delete(
    @Param('paymentId', ParseIntPipe) paymentId: number,
  ): Promise<void> {
    await this.advancePaymentService.delete(paymentId);
  }

  @Patch(':paymentId')
  @ApiParam({ name: 'paymentId', required: true })
  @ApiBody({ type: CreateAdvancePaymentDto })
  @ApiResponse({ status: 200, type: AdvancePaymentResponseDto })
  @ModulePermissions({ module: 'advance-payments', action: 'update' })
  update(
    @Param('paymentId', ParseIntPipe) paymentId: number,
    @Body() dto: CreateAdvancePaymentDto,
  ): Promise<AdvancePaymentResponseDto> {
    return this.advancePaymentService.update(paymentId, dto);
  }
}
