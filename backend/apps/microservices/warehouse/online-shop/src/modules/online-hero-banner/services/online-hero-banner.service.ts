import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { mkdir, unlink, writeFile } from 'fs/promises';
import { extname, join, normalize } from 'path';
import { randomBytes } from 'crypto';
import { CreateOnlineHeroBannerDto } from '../dto/create-online-hero-banner.dto';
import { ListOnlineHeroBannerDto } from '../dto/list-online-hero-banner.dto';
import { UpdateOnlineHeroBannerDto } from '../dto/update-online-hero-banner.dto';
import { OnlineHeroBanner } from '../entities/online-hero-banner.entity';
import { resolveUploadsRoot } from '../../../uploads-path.util';

@Injectable()
export class OnlineHeroBannerService {
  constructor(
    @InjectRepository(OnlineHeroBanner)
    private readonly repo: Repository<OnlineHeroBanner>,
  ) {}

  async findAll(query: ListOnlineHeroBannerDto): Promise<OnlineHeroBanner[]> {
    const qb = this.repo
      .createQueryBuilder('banner')
      .orderBy('banner.sortOrder', 'ASC')
      .addOrderBy('banner.createdAt', 'DESC')
      .addOrderBy('banner.id', 'DESC');

    if (!query.includeInactive) {
      qb.where('banner.isActive = :isActive', { isActive: true });
    }

    return qb.getMany();
  }

  async findPublic(): Promise<OnlineHeroBanner[]> {
    return this.repo.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC', createdAt: 'DESC', id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<OnlineHeroBanner> {
    const entity = await this.repo.findOne({ where: { id, isActive: true } });
    if (!entity) {
      throw new NotFoundException('Hero banner topilmadi');
    }
    return entity;
  }

  async create(dto: CreateOnlineHeroBannerDto): Promise<OnlineHeroBanner> {
    const entity = this.repo.create({
      imageUrl: dto.imageUrl.trim(),
      linkUrl: dto.linkUrl?.trim() || null,
      sortOrder: dto.sortOrder ?? 0,
    });
    return this.repo.save(entity);
  }

  async update(
    id: number,
    dto: UpdateOnlineHeroBannerDto,
  ): Promise<OnlineHeroBanner> {
    const entity = await this.findOne(id);
    const previousImageUrl = entity.imageUrl;

    if (dto.imageUrl !== undefined) {
      entity.imageUrl = dto.imageUrl.trim();
    }

    if (dto.linkUrl !== undefined) {
      entity.linkUrl = dto.linkUrl?.trim() || null;
    }

    if (dto.sortOrder !== undefined) {
      entity.sortOrder = dto.sortOrder;
    }

    const saved = await this.repo.save(entity);

    const imageChanged =
      dto.imageUrl !== undefined &&
      previousImageUrl.trim() !== saved.imageUrl.trim();
    if (imageChanged) {
      await this.safeRemoveUploadedFile(previousImageUrl);
    }

    return saved;
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.safeRemoveUploadedFile(entity.imageUrl);
    await this.repo.delete({ id: entity.id });
  }

  async uploadImage(
    file: Express.Multer.File,
    bannerLabel?: string,
  ): Promise<string> {
    if (!file) {
      throw new BadRequestException('Rasm fayli yuborilmagan');
    }

    const safeLabel = this.buildSlug((bannerLabel ?? '').trim()) || 'hero';
    const uploadsRoot = resolveUploadsRoot();
    const relativeDir = join('online-hero-banners', safeLabel);
    const absoluteDir = join(uploadsRoot, relativeDir);
    await mkdir(absoluteDir, { recursive: true });

    const extension = this.resolveImageExtension(file);
    const randomPart = randomBytes(4).toString('hex');
    const fileName = `hero-banner-${Date.now()}-${randomPart}${extension}`;
    const absoluteFilePath = join(absoluteDir, fileName);
    await writeFile(absoluteFilePath, file.buffer);

    return `/${join('uploads', relativeDir, fileName).replace(/\\/g, '/')}`;
  }

  private buildSlug(value: string): string {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private resolveImageExtension(file: Express.Multer.File): string {
    const mime = String(file.mimetype || '').toLowerCase();
    if (mime === 'image/jpeg' || mime === 'image/jpg') return '.jpg';
    if (mime === 'image/png') return '.png';
    if (mime === 'image/webp') return '.webp';
    if (mime === 'image/gif') return '.gif';
    if (mime === 'image/svg+xml') return '.svg';
    const fromName = extname(file.originalname || '').toLowerCase();
    return fromName || '.jpg';
  }

  private async safeRemoveUploadedFile(imageUrl?: string | null): Promise<void> {
    const rawPath = String(imageUrl ?? '').trim();
    if (!rawPath.startsWith('/uploads/')) return;

    const normalizedRelative = normalize(rawPath).replace(/^(\.\.(\/|\\|$))+/, '');
    const uploadsRoot = resolveUploadsRoot();
    const relativePathInsideUploads = normalizedRelative.replace(
      /^[/\\]uploads[/\\]/,
      '',
    );
    const absoluteFilePath = join(uploadsRoot, relativePathInsideUploads);
    const absoluteRoot = normalize(uploadsRoot + '/');
    const absoluteNormalizedFile = normalize(absoluteFilePath);

    if (!absoluteNormalizedFile.startsWith(absoluteRoot)) return;

    try {
      await unlink(absoluteNormalizedFile);
    } catch {
      // File allaqachon yo'q bo'lishi mumkin; bu holatda jarayonni to'xtatmaymiz.
    }
  }
}
