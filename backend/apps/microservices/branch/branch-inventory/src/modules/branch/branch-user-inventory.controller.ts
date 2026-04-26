import { Controller, Get, Param, ParseIntPipe, Req } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import {
  BranchInventoryResponseDto,
} from './dto/branch-response.dto';
import { BranchInventoryService } from './services/branch-inventory.service';
import { BranchUserContextService } from './services/branch-user-context.service';

type RequestUser = {
  user?: {
    id?: number | string;
  };
};

@ApiTags('Branch User Inventory')
@ApiBearerAuth('access-token')
@Controller('api/branch')
export class BranchUserInventoryController {
  constructor(
    private readonly inventoryService: BranchInventoryService,
    private readonly contextService: BranchUserContextService,
  ) {}

  @Get('inventory')
  @ApiOperation({ summary: 'Get current branch inventory lines' })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto, isArray: true })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async getMyInventory(@Req() req: RequestUser): Promise<BranchInventoryResponseDto[]> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    return this.inventoryService.getInventory(branchId);
  }

  @Get('inventory/:bookVariantId')
  @ApiOperation({ summary: 'Get one current branch inventory line by variant' })
  @ApiParam({ name: 'bookVariantId', type: Number })
  @ApiResponse({ status: 200, type: BranchInventoryResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async getMyInventoryLine(
    @Req() req: RequestUser,
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
  ): Promise<BranchInventoryResponseDto> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    return this.inventoryService.getInventoryLine(branchId, bookVariantId);
  }
}
