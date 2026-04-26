import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { mkdir, writeFile } from 'fs/promises';
import { extname, join } from 'path';
import { randomBytes } from 'crypto';
import { Author } from '../entities/author.entity';
import { CreateAuthorDto } from '../dto/create-author.dto';
import { UpdateAuthorDto } from '../dto/update-author.dto';
import { resolveUploadsRoot } from '../../../uploads-path.util';

@Injectable()
export class AuthorService {
  constructor(
    @InjectRepository(Author)
    private readonly repo: Repository<Author>,
  ) {}

  findAll(): Promise<Author[]> {
    return this.repo.find({
      where: { isActive: true },
      order: { createdAt: 'DESC', id: 'DESC' },
    });
  }

  findAllPublic(): Promise<Author[]> {
    return this.repo.find({
      where: { isActive: true },
      order: { isTop: 'DESC', createdAt: 'DESC', id: 'DESC' },
    });
  }

  findOne(id: number): Promise<Author | null> {
    return this.repo.findOne({ where: { id, isActive: true } });
  }

  async create(dto: CreateAuthorDto): Promise<Author> {
    const normalizedName = dto.name.trim();
    const exists = await this.repo.findOne({
      where: { name: normalizedName, isActive: true },
    });
    if (exists) {
      throw new BadRequestException('Bunday muallif allaqachon mavjud');
    }

    const author = this.repo.create({
      name: normalizedName,
      imageUrl: dto.imageUrl?.trim() || undefined,
      isTop: dto.isTop ?? false,
      description: dto.description?.trim() || undefined,
    });
    return this.repo.save(author);
  }

  async update(id: number, dto: UpdateAuthorDto): Promise<Author> {
    const author = await this.repo.findOne({ where: { id, isActive: true } });
    if (!author) {
      throw new NotFoundException('Muallif topilmadi');
    }

    if (dto.name) {
      const normalizedName = dto.name.trim();
      const exists = await this.repo.findOne({
        where: { name: normalizedName, isActive: true },
      });
      if (exists && exists.id !== id) {
        throw new BadRequestException('Bunday muallif allaqachon mavjud');
      }
      author.name = normalizedName;
    }

    if (dto.imageUrl !== undefined) {
      author.imageUrl = dto.imageUrl?.trim() || undefined;
    }
    if (dto.description !== undefined) {
      author.description = dto.description?.trim() || undefined;
    }
    if (dto.isTop !== undefined) {
      author.isTop = dto.isTop;
    }

    return this.repo.save(author);
  }

  async remove(id: number): Promise<void> {
    const author = await this.repo.findOne({ where: { id, isActive: true } });
    if (!author) {
      throw new NotFoundException('Muallif topilmadi');
    }
    author.isActive = false;
    author.deletedAt = new Date();
    await this.repo.save(author);
  }

  async uploadImage(
    authorName: string,
    file: Express.Multer.File,
  ): Promise<string> {
    const normalizedName = authorName.trim();
    if (!normalizedName) {
      throw new BadRequestException('Muallif nomi yuborilmagan');
    }
    if (!file) {
      throw new BadRequestException('Rasm fayli yuborilmagan');
    }

    const safeAuthorSlug = this.buildAuthorSlug(normalizedName) || 'author';
    const uploadsRoot = resolveUploadsRoot();
    const relativeDir = join('authors', safeAuthorSlug);
    const absoluteDir = join(uploadsRoot, relativeDir);
    await mkdir(absoluteDir, { recursive: true });

    const extension = this.resolveImageExtension(file);
    const randomPart = randomBytes(4).toString('hex');
    const fileName = `author-${Date.now()}-${randomPart}${extension}`;
    const absoluteFilePath = join(absoluteDir, fileName);
    await writeFile(absoluteFilePath, file.buffer);

    return `/${join('uploads', relativeDir, fileName).replace(/\\/g, '/')}`;
  }

  private buildAuthorSlug(name: string): string {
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
