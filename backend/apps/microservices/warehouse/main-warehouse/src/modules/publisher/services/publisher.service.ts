import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { mkdir, writeFile } from 'fs/promises';
import { extname, join } from 'path';
import { randomBytes } from 'crypto';
import { CreatePublisherDto } from '../dto/create-publisher.dto';
import { UpdatePublisherDto } from '../dto/update-publisher.dto';
import { Publisher, type PublisherItemType } from '../entities/publisher.entity';
import { resolveUploadsRoot } from '../../../uploads-path.util';

@Injectable()
export class PublisherService {
  constructor(
    @InjectRepository(Publisher)
    private readonly repo: Repository<Publisher>,
  ) {}

  findAll(itemType?: PublisherItemType): Promise<Publisher[]> {
    return this.repo.find({
      where: { isActive: true, ...(itemType ? { itemType } : {}) },
      order: { name: 'ASC' },
    });
  }

  findOne(id: number): Promise<Publisher | null> {
    return this.repo.findOne({ where: { id, isActive: true } });
  }

  async create(dto: CreatePublisherDto): Promise<Publisher> {
    const normalizedName = dto.name.trim();
    const itemType = dto.itemType ?? 'book';
    const exists = await this.repo.findOne({
      where: { name: normalizedName, itemType, isActive: true },
    });
    if (exists) {
      throw new BadRequestException('Bunday nashriyot allaqachon mavjud');
    }

    const publisher = this.repo.create({ name: normalizedName, itemType });
    publisher.imageUrl = dto.imageUrl?.trim() || undefined;
    publisher.description = dto.description?.trim() || undefined;
    return this.repo.save(publisher);
  }

  async update(id: number, dto: UpdatePublisherDto): Promise<Publisher> {
    const publisher = await this.repo.findOne({ where: { id, isActive: true } });
    if (!publisher) {
      throw new NotFoundException('Nashriyot topilmadi');
    }

    if (dto.name) {
      const normalizedName = dto.name.trim();
      const exists = await this.repo.findOne({
        where: {
          name: normalizedName,
          itemType: dto.itemType ?? publisher.itemType,
          isActive: true,
        },
      });
      if (exists && exists.id !== id) {
        throw new BadRequestException('Bunday nashriyot allaqachon mavjud');
      }
      publisher.name = normalizedName;
    }

    if (dto.imageUrl !== undefined) {
      publisher.imageUrl = dto.imageUrl?.trim() || undefined;
    }
    if (dto.description !== undefined) {
      publisher.description = dto.description?.trim() || undefined;
    }
    if (dto.itemType) {
      publisher.itemType = dto.itemType;
    }

    return this.repo.save(publisher);
  }

  async remove(id: number): Promise<void> {
    const publisher = await this.repo.findOne({ where: { id, isActive: true } });
    if (!publisher) {
      throw new NotFoundException('Nashriyot topilmadi');
    }
    publisher.isActive = false;
    publisher.deletedAt = new Date();
    await this.repo.save(publisher);
  }

  async uploadImage(
    publisherName: string,
    file: Express.Multer.File,
  ): Promise<string> {
    const normalizedName = publisherName.trim();
    if (!normalizedName) {
      throw new BadRequestException('Nashriyot nomi yuborilmagan');
    }
    if (!file) {
      throw new BadRequestException('Rasm fayli yuborilmagan');
    }

    const safePublisherSlug = this.buildPublisherSlug(normalizedName) || 'publisher';
    const uploadsRoot = resolveUploadsRoot();
    const relativeDir = join('publishers', safePublisherSlug);
    const absoluteDir = join(uploadsRoot, relativeDir);
    await mkdir(absoluteDir, { recursive: true });

    const extension = this.resolveImageExtension(file);
    const randomPart = randomBytes(4).toString('hex');
    const fileName = `publisher-${Date.now()}-${randomPart}${extension}`;
    const absoluteFilePath = join(absoluteDir, fileName);
    await writeFile(absoluteFilePath, file.buffer);

    return `/${join('uploads', relativeDir, fileName).replace(/\\/g, '/')}`;
  }

  private buildPublisherSlug(name: string): string {
    return name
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
}
