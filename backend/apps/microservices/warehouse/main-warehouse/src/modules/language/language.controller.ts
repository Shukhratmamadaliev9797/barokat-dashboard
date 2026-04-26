import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreateLanguageDto } from './dto/create-language.dto';
import { LanguageResponseDto } from './dto/language-response.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';
import { LanguageService } from './services/language.service';
import { toLanguageResponse } from './transformers/language.transformer';

@ApiTags('Languages')
@ApiBearerAuth('access-token')
@Controller('api/languages')
export class LanguageController {
  constructor(private readonly service: LanguageService) {}

  @Get()
  @ApiOperation({ summary: 'List active languages' })
  @ApiResponse({ status: 200, type: LanguageResponseDto, isArray: true })
  @ModulePermissions({ module: 'languages', action: 'read' })
  async findAll(): Promise<LanguageResponseDto[]> {
    const items = await this.service.findAll();
    return items.map((item) => toLanguageResponse(item));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get language by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: LanguageResponseDto })
  @ApiResponse({ status: 404, description: 'Language not found' })
  @ModulePermissions({ module: 'languages', action: 'read' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<LanguageResponseDto> {
    return toLanguageResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create language' })
  @ApiBody({ type: CreateLanguageDto })
  @ApiResponse({ status: 201, type: LanguageResponseDto })
  @ApiResponse({ status: 400, description: 'Validation error or duplicate languageDocument' })
  @ModulePermissions({ module: 'languages', action: 'create' })
  async create(@Body() dto: CreateLanguageDto): Promise<LanguageResponseDto> {
    return toLanguageResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update language' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateLanguageDto })
  @ApiResponse({ status: 200, type: LanguageResponseDto })
  @ApiResponse({ status: 404, description: 'Language not found' })
  @ModulePermissions({ module: 'languages', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLanguageDto,
  ): Promise<LanguageResponseDto> {
    return toLanguageResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete language' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Language not found' })
  @ModulePermissions({ module: 'languages', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
