import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '@access-control/index';

@ApiTags('Branch Inventory Service')
@Controller('api/branch-inventory-service')
export class BranchInventoryServiceController {
  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Branch inventory service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return {
      status: 'ok',
      service: 'branch-inventory',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Branch inventory service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return {
      status: 'ready',
      service: 'branch-inventory',
      timestamp: new Date().toISOString(),
    };
  }
}
