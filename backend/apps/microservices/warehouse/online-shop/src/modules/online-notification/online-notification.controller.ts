import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import { CreateOnlineNotificationDto } from './dto/create-online-notification.dto';
import { ListOnlineNotificationDto } from './dto/list-online-notification.dto';
import { OnlineNotificationResponseDto } from './dto/online-notification-response.dto';
import { OnlineNotificationService } from './services/online-notification.service';
import { toOnlineNotificationResponse } from './transformers/online-notification.transformer';

@ApiTags('Online Notifications')
@ApiBearerAuth('access-token')
@Controller('api/online-notifications')
export class OnlineNotificationController {
  constructor(private readonly service: OnlineNotificationService) {}

  @Get()
  @ApiOperation({ summary: 'List online notifications' })
  @ApiQuery({ name: 'clientId', required: false, type: Number })
  @ApiQuery({ name: 'isRead', required: false, type: Boolean })
  @ApiResponse({
    status: 200,
    type: OnlineNotificationResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'online-notifications', action: 'read' })
  async findAll(
    @Query() query: ListOnlineNotificationDto,
  ): Promise<OnlineNotificationResponseDto[]> {
    return (await this.service.findAll(query)).map((item) =>
      toOnlineNotificationResponse(item),
    );
  }

  @Get('public/client/:clientId')
  @Public()
  @ApiOperation({ summary: 'List notifications by online client id (public)' })
  @ApiParam({ name: 'clientId', required: true, type: Number })
  @ApiResponse({
    status: 200,
    type: OnlineNotificationResponseDto,
    isArray: true,
  })
  async findPublicByClient(
    @Param('clientId', ParseIntPipe) clientId: number,
  ): Promise<OnlineNotificationResponseDto[]> {
    return (await this.service.findAll({ clientId })).map((item) =>
      toOnlineNotificationResponse(item),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get notification by id' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: OnlineNotificationResponseDto })
  @ModulePermissions({ module: 'online-notifications', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineNotificationResponseDto> {
    return toOnlineNotificationResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create notification (admin)' })
  @ApiBody({ type: CreateOnlineNotificationDto })
  @ApiResponse({ status: 201, type: OnlineNotificationResponseDto })
  @ModulePermissions({ module: 'online-notifications', action: 'create' })
  async create(
    @Body() dto: CreateOnlineNotificationDto,
  ): Promise<OnlineNotificationResponseDto> {
    return toOnlineNotificationResponse(await this.service.create(dto));
  }

  @Post(':id/read')
  @ApiOperation({ summary: 'Mark one notification as read' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: OnlineNotificationResponseDto })
  @ModulePermissions({ module: 'online-notifications', action: 'update' })
  async markRead(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineNotificationResponseDto> {
    return toOnlineNotificationResponse(await this.service.markRead(id));
  }

  @Post('public/client/:clientId/read-all')
  @Public()
  @ApiOperation({ summary: 'Mark all client notifications as read (public)' })
  @ApiParam({ name: 'clientId', required: true, type: Number })
  @ApiResponse({
    status: 200,
    schema: {
      example: { success: true, updated: 3 },
    },
  })
  async markAllPublic(
    @Param('clientId', ParseIntPipe) clientId: number,
  ): Promise<{ success: true; updated: number }> {
    const updated = await this.service.markAllRead(clientId);
    return { success: true, updated };
  }
}
