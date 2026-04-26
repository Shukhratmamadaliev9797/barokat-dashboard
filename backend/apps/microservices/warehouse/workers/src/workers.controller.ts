import { Controller, Get, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '@access-control/index';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { EmployeeActionLogService } from '@common/modules/activity-log/services/employee-action-log.service';

@ApiTags('Workers Service')
@Controller('api/workers')
export class WorkersController {
  constructor(private readonly actionLogs: EmployeeActionLogService) {}

  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Workers service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return {
      status: 'ok',
      service: 'workers',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Workers service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return {
      status: 'ready',
      service: 'workers',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('activity')
  @ApiOperation({ summary: 'List employee action logs' })
  @ApiOkResponse({ description: 'Action logs listed' })
  @ModulePermissions({ module: 'users', action: 'read' })
  listActivity(
    @Query('actorUserId') actorUserIdRaw?: string,
    @Query('module') module?: string,
    @Query('action') action?: string,
    @Query('entityType') entityType?: string,
    @Query('entityId') entityId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('limit') limitRaw?: string,
    @Query('offset') offsetRaw?: string,
  ) {
    const actorUserId = Number(actorUserIdRaw);
    const limit = Number(limitRaw);
    const offset = Number(offsetRaw);

    return this.actionLogs.list({
      actorUserId:
        Number.isInteger(actorUserId) && actorUserId > 0
          ? actorUserId
          : undefined,
      module,
      action,
      entityType,
      entityId,
      from,
      to,
      limit: Number.isFinite(limit) ? limit : undefined,
      offset: Number.isFinite(offset) ? offset : undefined,
    });
  }
}
