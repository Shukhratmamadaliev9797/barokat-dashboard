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
import { CreateOnlineBookCommentDto } from './dto/create-online-book-comment.dto';
import { ListOnlineBookCommentDto } from './dto/list-online-book-comment.dto';
import { OnlineBookCommentResponseDto } from './dto/online-book-comment-response.dto';
import { UpdateOnlineBookCommentStatusDto } from './dto/update-online-book-comment-status.dto';
import { UpdatePublicOnlineBookCommentDto } from './dto/update-public-online-book-comment.dto';
import { ONLINE_BOOK_COMMENT_STATUSES } from './entities/online-book-comment.entity';
import { OnlineBookCommentService } from './services/online-book-comment.service';
import { toOnlineBookCommentResponse } from './transformers/online-book-comment.transformer';

@ApiTags('Online Book Comments')
@ApiBearerAuth('access-token')
@Controller('api/online-book-comments')
export class OnlineBookCommentController {
  constructor(private readonly service: OnlineBookCommentService) {}

  @Get('public/summary')
  @Public()
  @ApiOperation({ summary: 'Get approved rating summary by book ids' })
  @ApiQuery({
    name: 'bookIds',
    required: true,
    type: String,
    example: '19,24,31',
  })
  @ApiResponse({
    status: 200,
    schema: {
      example: [
        { bookId: 19, averageRating: 4.6, reviewsCount: 12 },
        { bookId: 24, averageRating: 5, reviewsCount: 3 },
      ],
    },
  })
  getPublicSummary(
    @Query('bookIds') bookIdsRaw?: string,
  ): Promise<
    Array<{ bookId: number; averageRating: number; reviewsCount: number }>
  > {
    const bookIds = (bookIdsRaw ?? '')
      .split(',')
      .map((value) => Number(value.trim()))
      .filter((value) => Number.isInteger(value) && value > 0);
    return this.service.getPublicRatingSummaryByBookIds(bookIds);
  }

  @Get('public/book/:bookId')
  @Public()
  @ApiOperation({ summary: 'List approved comments by book' })
  @ApiParam({ name: 'bookId', type: Number })
  @ApiQuery({ name: 'bookVariantId', required: false, type: Number })
  @ApiResponse({
    status: 200,
    type: OnlineBookCommentResponseDto,
    isArray: true,
  })
  async findPublicByBook(
    @Param('bookId', ParseIntPipe) bookId: number,
    @Query('bookVariantId') bookVariantId?: string,
  ): Promise<OnlineBookCommentResponseDto[]> {
    const parsedVariantId = bookVariantId ? Number(bookVariantId) : undefined;
    const comments = await this.service.findPublicByBook(
      bookId,
      Number.isFinite(parsedVariantId) ? parsedVariantId : undefined,
    );

    return comments.map((item) => toOnlineBookCommentResponse(item));
  }

  @Get('public/mine')
  @Public()
  @ApiOperation({ summary: 'Get my comment by client and book' })
  @ApiQuery({ name: 'bookId', required: true, type: Number })
  @ApiQuery({ name: 'clientId', required: true, type: Number })
  @ApiResponse({ status: 200, type: OnlineBookCommentResponseDto })
  async findPublicMine(
    @Query('bookId', ParseIntPipe) bookId: number,
    @Query('clientId', ParseIntPipe) clientId: number,
  ): Promise<OnlineBookCommentResponseDto | null> {
    const comment = await this.service.findPublicMine(bookId, clientId);
    return comment ? toOnlineBookCommentResponse(comment) : null;
  }

  @Get('public/eligibility')
  @Public()
  @ApiOperation({
    summary: 'Check whether client can write review for given book/variant',
  })
  @ApiQuery({ name: 'bookId', required: true, type: Number })
  @ApiQuery({ name: 'clientId', required: true, type: Number })
  @ApiQuery({ name: 'bookVariantId', required: false, type: Number })
  @ApiResponse({
    status: 200,
    schema: { example: { canReview: true } },
  })
  async checkPublicEligibility(
    @Query('bookId', ParseIntPipe) bookId: number,
    @Query('clientId', ParseIntPipe) clientId: number,
    @Query('bookVariantId') bookVariantIdRaw?: string,
  ): Promise<{ canReview: boolean }> {
    const parsedVariantId = bookVariantIdRaw ? Number(bookVariantIdRaw) : null;
    const bookVariantId =
      Number.isInteger(parsedVariantId) && Number(parsedVariantId) > 0
        ? Number(parsedVariantId)
        : null;

    const canReview = await this.service.canClientReviewPurchasedBook({
      clientId,
      bookId,
      bookVariantId,
    });
    return { canReview };
  }

  @Post('public/create')
  @Public()
  @ApiOperation({ summary: 'Create new book comment (public)' })
  @ApiBody({ type: CreateOnlineBookCommentDto })
  @ApiResponse({ status: 201, type: OnlineBookCommentResponseDto })
  async createPublic(
    @Body() dto: CreateOnlineBookCommentDto,
  ): Promise<OnlineBookCommentResponseDto> {
    return toOnlineBookCommentResponse(await this.service.createPublic(dto));
  }

  @Post('public/update')
  @Public()
  @ApiOperation({
    summary: 'Update existing book comment (public); resets status to pending',
  })
  @ApiBody({ type: UpdatePublicOnlineBookCommentDto })
  @ApiResponse({ status: 200, type: OnlineBookCommentResponseDto })
  async updatePublic(
    @Body() dto: UpdatePublicOnlineBookCommentDto,
  ): Promise<OnlineBookCommentResponseDto> {
    return toOnlineBookCommentResponse(await this.service.updatePublic(dto));
  }

  @Get()
  @ApiOperation({ summary: 'List online book comments (admin)' })
  @ApiQuery({ name: 'bookId', required: false, type: Number })
  @ApiQuery({ name: 'bookVariantId', required: false, type: Number })
  @ApiQuery({ name: 'clientId', required: false, type: Number })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ONLINE_BOOK_COMMENT_STATUSES,
  })
  @ApiResponse({
    status: 200,
    type: OnlineBookCommentResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'online-book-comments', action: 'read' })
  async findAll(
    @Query() query: ListOnlineBookCommentDto,
  ): Promise<OnlineBookCommentResponseDto[]> {
    return (await this.service.findAll(query)).map((item) =>
      toOnlineBookCommentResponse(item),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get online book comment by id (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: OnlineBookCommentResponseDto })
  @ModulePermissions({ module: 'online-book-comments', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineBookCommentResponseDto> {
    return toOnlineBookCommentResponse(await this.service.findOne(id));
  }

  @Post(':id/status')
  @ApiOperation({ summary: 'Approve/reject online book comment (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateOnlineBookCommentStatusDto })
  @ApiResponse({ status: 200, type: OnlineBookCommentResponseDto })
  @ModulePermissions({ module: 'online-book-comments', action: 'update' })
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOnlineBookCommentStatusDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<OnlineBookCommentResponseDto> {
    const actor = req.user?.id ? String(req.user.id) : undefined;
    return toOnlineBookCommentResponse(
      await this.service.updateStatus(id, dto, actor),
    );
  }

  @Post(':id/archive')
  @ApiOperation({ summary: 'Archive rejected online book comment (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, schema: { example: { success: true } } })
  @ModulePermissions({ module: 'online-book-comments', action: 'update' })
  async archive(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<{ success: true }> {
    const actor = req.user?.id ? String(req.user.id) : undefined;
    await this.service.archive(id, actor);
    return { success: true };
  }
}
