import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreateSalaryPaymentDto } from './dto/create-salary-payment.dto';
import { SalaryPaymentListQueryDto } from './dto/salary-payment-list-query.dto';
import { SalaryPaymentResponseDto } from './dto/salary-payment-response.dto';
import { SalaryPaymentService } from './services/salary-payment.service';
import { PaginationResult } from '@common/utils/pagination.util';

@ApiTags('Salary payments')
@Controller('api/salary-payments')
export class SalaryPaymentController {
  constructor(private readonly salaryPaymentService: SalaryPaymentService) {}

  @Post()
  @ApiBody({ type: CreateSalaryPaymentDto })
  @ApiResponse({ status: 201, type: SalaryPaymentResponseDto })
  @ModulePermissions({ module: 'salary-payments', action: 'create' })
  create(@Body() dto: CreateSalaryPaymentDto): Promise<SalaryPaymentResponseDto> {
    return this.salaryPaymentService.create(dto);
  }

  @Get()
  @ApiResponse({ status: 200, type: SalaryPaymentResponseDto, isArray: true })
  @ModulePermissions({ module: 'salary-payments', action: 'read' })
  findAll(
    @Query() query: SalaryPaymentListQueryDto,
  ): Promise<PaginationResult<SalaryPaymentResponseDto>> {
    return this.salaryPaymentService.findAll(query);
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true })
  @ApiResponse({ status: 200, type: SalaryPaymentResponseDto })
  @ModulePermissions({ module: 'salary-payments', action: 'read' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<SalaryPaymentResponseDto> {
    return this.salaryPaymentService.findOne(id);
  }
}
