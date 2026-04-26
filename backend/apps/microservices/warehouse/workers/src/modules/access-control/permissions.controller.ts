import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { PermissionsService } from './services/permissions.service';
import { PermissionsQueryDto } from './dto/permissions-query.dto';

@ApiTags('Permissions')
@Controller('api/permissions')
export class PermissionsController {
  constructor(private readonly service: PermissionsService) {}

  @Get()
  @ModulePermissions({ module: 'permissions', action: 'read' })
  findAll(@Query() query: PermissionsQueryDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ModulePermissions({ module: 'permissions', action: 'read' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
