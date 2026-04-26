import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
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
import { CreateOnlineContactMessageDto } from './dto/create-online-contact-message.dto';
import { ListOnlineContactMessageDto } from './dto/list-online-contact-message.dto';
import { OnlineContactMessageResponseDto } from './dto/online-contact-message-response.dto';
import { UpdateOnlineContactMessageStatusDto } from './dto/update-online-contact-message-status.dto';
import { ONLINE_CONTACT_MESSAGE_STATUSES } from './entities/online-contact-message.entity';
import { OnlineContactMessageService } from './services/online-contact-message.service';
import { toOnlineContactMessageResponse } from './transformers/online-contact-message.transformer';

@ApiTags('Online Contact Messages')
@ApiBearerAuth('access-token')
@Controller('api/online-contact-messages')
export class OnlineContactMessageController {
  constructor(private readonly service: OnlineContactMessageService) {}

  @Post('public/create')
  @Public()
  @ApiOperation({ summary: 'Create online contact message (public)' })
  @ApiBody({ type: CreateOnlineContactMessageDto })
  @ApiResponse({ status: 201, type: OnlineContactMessageResponseDto })
  async createPublic(
    @Body() dto: CreateOnlineContactMessageDto,
  ): Promise<OnlineContactMessageResponseDto> {
    return toOnlineContactMessageResponse(await this.service.createPublic(dto));
  }

  @Get()
  @ApiOperation({ summary: 'List online contact messages (admin)' })
  @ApiQuery({ name: 'clientId', required: false, type: Number })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ONLINE_CONTACT_MESSAGE_STATUSES,
  })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'skip', required: false, type: Number })
  @ApiResponse({
    status: 200,
    type: OnlineContactMessageResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'online-contact-messages', action: 'read' })
  async findAll(
    @Query() query: ListOnlineContactMessageDto,
  ): Promise<OnlineContactMessageResponseDto[]> {
    return (await this.service.findAll(query)).map((item) =>
      toOnlineContactMessageResponse(item),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get online contact message by id (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: OnlineContactMessageResponseDto })
  @ModulePermissions({ module: 'online-contact-messages', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineContactMessageResponseDto> {
    return toOnlineContactMessageResponse(await this.service.findOne(id));
  }

  @Post(':id/status')
  @ApiOperation({ summary: 'Update online contact message status (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateOnlineContactMessageStatusDto })
  @ApiResponse({ status: 200, type: OnlineContactMessageResponseDto })
  @ModulePermissions({ module: 'online-contact-messages', action: 'update' })
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOnlineContactMessageStatusDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<OnlineContactMessageResponseDto> {
    const actor = req.user?.id ? String(req.user.id) : undefined;
    return toOnlineContactMessageResponse(
      await this.service.updateStatus(id, dto, actor),
    );
  }
}
