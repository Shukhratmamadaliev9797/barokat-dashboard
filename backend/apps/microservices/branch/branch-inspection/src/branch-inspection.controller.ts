import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '@access-control/index';

@ApiTags('Branch Inspection Service')
@Controller('api/branch-inspection-service')
export class BranchInspectionController {
  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Branch inspection service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return {
      status: 'ok',
      service: 'branch-inspection',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Branch inspection service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return {
      status: 'ready',
      service: 'branch-inspection',
      timestamp: new Date().toISOString(),
    };
  }
}
