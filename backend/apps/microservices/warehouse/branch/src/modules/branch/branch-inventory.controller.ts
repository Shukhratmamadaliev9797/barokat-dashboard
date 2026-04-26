import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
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
import { AdjustBranchInventoryLineDto } from './dto/adjust-branch-inventory-line.dto';
import { BranchInventoryResponseDto } from './dto/branch-response.dto';
import { ReplaceBranchInventoryDto } from './dto/replace-branch-inventory.dto';
import { BranchService } from './services/branch.service';

@ApiTags('Branch Inventory')
@ApiBearerAuth('access-token')
@Controller('api/branches')
export class BranchInventoryController {
  constructor(private readonly service: BranchService) {}

  @Get(':id/inventory')
  @ApiOperation({ summary: 'Get branch inventory lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto, isArray: true })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'read' })
  getInventory(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BranchInventoryResponseDto[]> {
    return this.service.getInventory(id);
  }

  @Get(':id/inventory/:bookVariantId')
  @ApiOperation({ summary: 'Get one inventory line by variant' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'bookVariantId', type: Number })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto })
  @ApiResponse({
    status: 404,
    description: 'Branch or inventory line not found',
  })
  @ModulePermissions({ module: 'branches', action: 'read' })
  getInventoryLine(
    @Param('id', ParseIntPipe) id: number,
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
  ): Promise<BranchInventoryResponseDto> {
    return this.service.getInventoryLine(id, bookVariantId);
  }

  @Get(':id/inventory-line/:lineId')
  @ApiOperation({ summary: 'Get one inventory line by line id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'lineId', type: Number })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto })
  @ApiResponse({
    status: 404,
    description: 'Branch or inventory line not found',
  })
  @ModulePermissions({ module: 'branches', action: 'read' })
  getInventoryLineById(
    @Param('id', ParseIntPipe) id: number,
    @Param('lineId', ParseIntPipe) lineId: number,
  ): Promise<BranchInventoryResponseDto> {
    return this.service.getInventoryLineById(id, lineId);
  }

  @Patch(':id/inventory')
  @ApiOperation({ summary: 'Replace branch inventory lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ReplaceBranchInventoryDto })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto, isArray: true })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'update' })
  replaceInventory(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReplaceBranchInventoryDto,
  ): Promise<BranchInventoryResponseDto[]> {
    return this.service.replaceInventory(id, dto.lines);
  }

  @Patch(':id/inventory/:bookVariantId')
  @ApiOperation({ summary: 'Adjust one inventory line by variant' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'bookVariantId', type: Number })
  @ApiBody({ type: AdjustBranchInventoryLineDto })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'update' })
  adjustInventoryLine(
    @Param('id', ParseIntPipe) id: number,
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
    @Body() dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    return this.service.adjustInventoryLine(id, bookVariantId, dto);
  }

  @Patch(':id/inventory-line/:lineId')
  @ApiOperation({ summary: 'Adjust one inventory line by line id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'lineId', type: Number })
  @ApiBody({ type: AdjustBranchInventoryLineDto })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'update' })
  adjustInventoryLineById(
    @Param('id', ParseIntPipe) id: number,
    @Param('lineId', ParseIntPipe) lineId: number,
    @Body() dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    return this.service.adjustInventoryLineById(id, lineId, dto);
  }
}
