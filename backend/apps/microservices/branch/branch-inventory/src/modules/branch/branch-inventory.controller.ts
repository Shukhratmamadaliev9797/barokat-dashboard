import { Body, Controller, Get, Param, ParseIntPipe, Patch } from '@nestjs/common';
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
import { ReplaceBranchInventoryDto } from './dto/replace-branch-inventory.dto';
import { BranchInventoryResponseDto } from './dto/branch-response.dto';
import { BranchInventoryService } from './services/branch-inventory.service';

@ApiTags('Branch Inventory')
@ApiBearerAuth('access-token')
@Controller('api/branches')
export class BranchInventoryController {
  constructor(private readonly inventoryService: BranchInventoryService) {}

  @Get(':id/inventory')
  @ApiOperation({ summary: 'Get branch inventory lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto, isArray: true })
  @ModulePermissions({ module: 'branches', action: 'read' })
  getInventory(
    @Param('id', ParseIntPipe) branchId: number,
  ): Promise<BranchInventoryResponseDto[]> {
    return this.inventoryService.getInventory(branchId);
  }

  @Get(':id/inventory/:bookVariantId')
  @ApiOperation({ summary: 'Get one inventory line by variant' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'bookVariantId', type: Number })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  getInventoryLine(
    @Param('id', ParseIntPipe) branchId: number,
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
  ): Promise<BranchInventoryResponseDto> {
    return this.inventoryService.getInventoryLine(branchId, bookVariantId);
  }

  @Patch(':id/inventory')
  @ApiOperation({ summary: 'Replace branch inventory lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ReplaceBranchInventoryDto })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto, isArray: true })
  @ModulePermissions({ module: 'branches', action: 'update' })
  replaceInventory(
    @Param('id', ParseIntPipe) branchId: number,
    @Body() dto: ReplaceBranchInventoryDto,
  ): Promise<BranchInventoryResponseDto[]> {
    return this.inventoryService.replaceInventory(branchId, dto.lines);
  }

  @Patch(':id/inventory/:bookVariantId')
  @ApiOperation({ summary: 'Adjust one inventory line by variant' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'bookVariantId', type: Number })
  @ApiBody({ type: AdjustBranchInventoryLineDto })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  adjustInventoryLine(
    @Param('id', ParseIntPipe) branchId: number,
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
    @Body() dto: AdjustBranchInventoryLineDto,
  ): Promise<BranchInventoryResponseDto> {
    return this.inventoryService.adjustInventoryLine(branchId, bookVariantId, dto);
  }
}
