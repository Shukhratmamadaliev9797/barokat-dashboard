import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { ReceiptTemplateQueryDto } from './dto/receipt-template-query.dto';
import { ReceiptTemplateResponseDto } from './dto/receipt-template-response.dto';
import { UpdateReceiptTemplateDto } from './dto/update-receipt-template.dto';
import { ReceiptTemplateService } from './services/receipt-template.service';

@ApiTags('POS')
@ApiBearerAuth('access-token')
@Controller('api/pos')
export class ReceiptTemplateController {
  constructor(private readonly service: ReceiptTemplateService) {}

  @Get('receipt-template')
  @ApiOperation({ summary: 'Get POS check/receipt template settings' })
  @ApiOkResponse({ type: ReceiptTemplateResponseDto })
  @ModulePermissions({ module: 'pos', action: 'read' })
  getTemplate(
    @Query() query: ReceiptTemplateQueryDto,
  ): Promise<ReceiptTemplateResponseDto> {
    return this.service.getTemplate(Number(query.warehouseId ?? 1));
  }

  @Put('receipt-template')
  @ApiOperation({ summary: 'Update POS check/receipt template settings' })
  @ApiOkResponse({ type: ReceiptTemplateResponseDto })
  @ModulePermissions({ module: 'pos', action: 'update' })
  updateTemplate(
    @Query() query: ReceiptTemplateQueryDto,
    @Body() dto: UpdateReceiptTemplateDto,
  ): Promise<ReceiptTemplateResponseDto> {
    return this.service.updateTemplate(Number(query.warehouseId ?? 1), dto);
  }
}
