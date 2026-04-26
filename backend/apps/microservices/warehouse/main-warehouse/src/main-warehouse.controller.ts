import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '@access-control/index';

@ApiTags('Main Warehouse Service')
@Controller('api/main-warehouse')
export class MainWarehouseController {
  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Main Warehouse service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return {
      status: 'ok',
      service: 'main-warehouse',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Main Warehouse service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return {
      status: 'ready',
      service: 'main-warehouse',
      timestamp: new Date().toISOString(),
    };
  }
}
