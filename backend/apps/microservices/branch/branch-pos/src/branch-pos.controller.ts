import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '@access-control/index';

@ApiTags('Branch POS Service')
@Controller('api/branch-pos-service')
export class BranchPosServiceController {
  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Branch POS service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return {
      status: 'ok',
      service: 'branch-pos',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Branch POS service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return {
      status: 'ready',
      service: 'branch-pos',
      timestamp: new Date().toISOString(),
    };
  }
}
