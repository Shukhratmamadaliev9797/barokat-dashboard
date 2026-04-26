import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';

@ApiTags('App Access')
@Controller('api/app')
export class AppAccessController {
  @Get('access')
  @ModulePermissions({ module: 'app-access', action: 'read' })
  @ApiOperation({ summary: 'Core application access check' })
  @ApiOkResponse({
    schema: {
      example: {
        status: 'ok',
        access: true,
      },
    },
  })
  access() {
    return {
      status: 'ok',
      access: true,
    };
  }
}

