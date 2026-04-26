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
import { ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreateStockLotDto } from './dto/create-stock-lot.dto';
import { StockLotResponseDto } from './dto/stock-lot-response.dto';
import { UpdateStockLotDto } from './dto/update-stock-lot.dto';
import { StockLotService } from './services/stock-lot.service';
import { toStockLotResponse } from './transformers/stock-lot.transformer';

@ApiTags('Stock Lots')
@Controller(['api/stock-lots', 'api/inventory-batches'])
export class StockLotController {
  constructor(private readonly service: StockLotService) {}

  @Get()
  @ApiResponse({ status: 200, type: StockLotResponseDto, isArray: true })
  @ModulePermissions({ module: 'inventory-batches', action: 'read' })
  async findAll(
    @Query('ownerWarehouseId') ownerWarehouseIdRaw?: string,
  ): Promise<StockLotResponseDto[]> {
    const ownerWarehouseId = Number(ownerWarehouseIdRaw ?? 0);
    return (
      await this.service.findAll(
        Number.isInteger(ownerWarehouseId) && ownerWarehouseId > 0
          ? ownerWarehouseId
          : undefined,
      )
    ).map((item) => toStockLotResponse(item));
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: StockLotResponseDto })
  @ModulePermissions({ module: 'inventory-batches', action: 'read' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<StockLotResponseDto> {
    return toStockLotResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiBody({ type: CreateStockLotDto })
  @ApiResponse({ status: 201, type: StockLotResponseDto })
  @ModulePermissions({ module: 'inventory-batches', action: 'create' })
  async create(@Body() dto: CreateStockLotDto): Promise<StockLotResponseDto> {
    return toStockLotResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateStockLotDto })
  @ApiResponse({ status: 200, type: StockLotResponseDto })
  @ModulePermissions({ module: 'inventory-batches', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStockLotDto,
  ): Promise<StockLotResponseDto> {
    return toStockLotResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'inventory-batches', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
