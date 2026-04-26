import { Controller, Get, NotFoundException, Req } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { BranchResponseDto } from './dto/branch-response.dto';
import { BranchService } from './services/branch.service';
import { BranchUserContextService } from './services/branch-user-context.service';

type RequestUser = {
  user?: {
    id?: number | string;
  };
};

@ApiTags('Branch User')
@ApiBearerAuth('access-token')
@Controller('api/branch')
export class BranchUserController {
  constructor(
    private readonly branchService: BranchService,
    private readonly contextService: BranchUserContextService,
  ) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user assigned branch' })
  @ApiResponse({ status: 200, type: BranchResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async getMyBranch(@Req() req: RequestUser): Promise<BranchResponseDto> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    const branch = await this.branchService.findOne(branchId);
    if (!branch) throw new NotFoundException('Branch not found');
    return branch;
  }
}
