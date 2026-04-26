import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '@access-control/index';

@ApiTags('Online Shop Service')
@Controller('api/online-shop-service')
export class OnlineShopController {
  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Online shop service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return {
      status: 'ok',
      service: 'online-shop',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Online shop service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return {
      status: 'ready',
      service: 'online-shop',
      timestamp: new Date().toISOString(),
    };
  }
}
