import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import { CreateOnlineClientDto } from './dto/create-online-client.dto';
import { OnlineClientResponseDto } from './dto/online-client-response.dto';
import { RegisterOnlineClientDto } from './dto/register-online-client.dto';
import { ResolveOnlineClientDto } from './dto/resolve-online-client.dto';
import { SendOnlineClientCodeDto } from './dto/send-online-client-code.dto';
import { UpdateOnlineClientDto } from './dto/update-online-client.dto';
import { VerifyOnlineClientCodeDto } from './dto/verify-online-client-code.dto';
import { OnlineClientService } from './services/online-client.service';
import { toOnlineClientResponse } from './transformers/online-client.transformer';

@ApiTags('Online Clients')
@ApiBearerAuth('access-token')
@Controller('api/online-clients')
export class OnlineClientController {
  constructor(private readonly service: OnlineClientService) {}

  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Online clients service health check' })
  @ApiOkResponse({ description: 'Service is healthy' })
  health() {
    return {
      status: 'ok',
      service: 'online-clients',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @Public()
  @ApiOperation({ summary: 'Online clients service readiness check' })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  readiness() {
    return {
      status: 'ready',
      service: 'online-clients',
      timestamp: new Date().toISOString(),
    };
  }

  @Post('register')
  @Public()
  @ApiOperation({ summary: 'Public online client register/upsert' })
  @ApiBody({ type: RegisterOnlineClientDto })
  @ApiResponse({ status: 201, type: OnlineClientResponseDto })
  async register(
    @Body() dto: RegisterOnlineClientDto,
  ): Promise<OnlineClientResponseDto> {
    return toOnlineClientResponse(await this.service.register(dto));
  }

  @Post('resolve')
  @Public()
  @ApiOperation({ summary: 'Resolve online client by telephone/email/google' })
  @ApiBody({ type: ResolveOnlineClientDto })
  @ApiResponse({
    status: 200,
    schema: {
      example: {
        exists: true,
        client: {
          id: 1,
          telephone: '+998941711438',
          customerName: 'Karimova Nodira',
          priceType: 'chakana',
          isActive: true,
        },
      },
    },
  })
  async resolve(@Body() dto: ResolveOnlineClientDto): Promise<{
    exists: boolean;
    client: OnlineClientResponseDto | null;
  }> {
    const client = await this.service.resolve(dto);
    return {
      exists: Boolean(client),
      client: client ? toOnlineClientResponse(client) : null,
    };
  }

  @Post('send-code')
  @Public()
  @ApiOperation({ summary: 'Send login verification code to phone/email' })
  @ApiBody({ type: SendOnlineClientCodeDto })
  async sendCode(@Body() dto: SendOnlineClientCodeDto): Promise<{
    exists: boolean;
    channel: 'phone' | 'email';
    destinationMasked: string;
    code?: string;
  }> {
    return this.service.sendLoginCode(dto);
  }

  @Post('verify-code')
  @Public()
  @ApiOperation({ summary: 'Verify login code and complete login' })
  @ApiBody({ type: VerifyOnlineClientCodeDto })
  async verifyCode(@Body() dto: VerifyOnlineClientCodeDto): Promise<{
    verified: boolean;
    exists: boolean;
    client: OnlineClientResponseDto | null;
  }> {
    const result = await this.service.verifyLoginCode(dto);
    return {
      verified: true,
      exists: result.exists,
      client: result.client ? toOnlineClientResponse(result.client) : null,
    };
  }

  @Get()
  @ApiOperation({ summary: 'List online clients' })
  @ApiResponse({ status: 200, type: OnlineClientResponseDto, isArray: true })
  @ModulePermissions({ module: 'online-clients', action: 'read' })
  async findAll(): Promise<OnlineClientResponseDto[]> {
    return (await this.service.findAll()).map((item) =>
      toOnlineClientResponse(item),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get online client by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: OnlineClientResponseDto })
  @ApiResponse({ status: 404, description: 'Online client not found' })
  @ModulePermissions({ module: 'online-clients', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineClientResponseDto> {
    const item = await this.service.findOne(id);
    if (!item) throw new NotFoundException('Online klient topilmadi');
    return toOnlineClientResponse(item);
  }

  @Post()
  @ApiOperation({ summary: 'Create online client (admin)' })
  @ApiBody({ type: CreateOnlineClientDto })
  @ApiResponse({ status: 201, type: OnlineClientResponseDto })
  @ModulePermissions({ module: 'online-clients', action: 'create' })
  async create(
    @Body() dto: CreateOnlineClientDto,
  ): Promise<OnlineClientResponseDto> {
    return toOnlineClientResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update online client' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateOnlineClientDto })
  @ApiResponse({ status: 200, type: OnlineClientResponseDto })
  @ApiResponse({ status: 404, description: 'Online client not found' })
  @ModulePermissions({ module: 'online-clients', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOnlineClientDto,
  ): Promise<OnlineClientResponseDto> {
    return toOnlineClientResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete online client' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Online client not found' })
  @ModulePermissions({ module: 'online-clients', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
