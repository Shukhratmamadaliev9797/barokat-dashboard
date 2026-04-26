import { Body, Controller, Delete, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { SupplierResponseDto } from './dto/supplier-response.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { SupplierService } from './services/supplier.service';
import { toSupplierResponse } from './transformers/supplier.transformer';

@ApiTags('Suppliers')
@ApiBearerAuth('access-token')
@Controller('api/suppliers')
export class SupplierCommandController {
  constructor(private readonly service: SupplierService) {}

  @Post()
  @ApiOperation({ summary: 'Create supplier' })
  @ApiBody({ type: CreateSupplierDto })
  @ApiResponse({ status: 201, type: SupplierResponseDto })
  @ModulePermissions({ module: 'suppliers', action: 'create' })
  async create(@Body() dto: CreateSupplierDto): Promise<SupplierResponseDto> {
    return toSupplierResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update supplier' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateSupplierDto })
  @ApiResponse({ status: 200, type: SupplierResponseDto })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSupplierDto,
  ): Promise<SupplierResponseDto> {
    return toSupplierResponse(await this.service.update(id, dto));
  }

  @Delete(':id/hard-delete')
  @ApiOperation({
    summary: "Hard delete supplier (only when no linked documents and positive balances)",
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({
    status: 400,
    description: "Supplier can't be hard deleted due to linked data or positive balances",
  })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'delete' })
  async hardDelete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.hardDelete(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete supplier' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
