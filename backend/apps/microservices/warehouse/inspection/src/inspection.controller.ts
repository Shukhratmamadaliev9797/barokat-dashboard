import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '@access-control/index';

function healthPayload() {
  return {
    status: 'ok',
    service: 'inspection',
    timestamp: new Date().toISOString(),
  };
}

function readyPayload() {
  return {
    status: 'ready',
    service: 'inspection',
    timestamp: new Date().toISOString(),
  };
}

@ApiTags('Inspection Service')
@Controller('api/inspection-service')
export class InspectionController {
  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Inspection service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return healthPayload();
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Inspection service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return readyPayload();
  }
}
