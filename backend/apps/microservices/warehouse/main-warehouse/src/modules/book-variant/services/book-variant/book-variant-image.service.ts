import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes } from 'crypto';
import { mkdir, unlink, writeFile } from 'fs/promises';
import { extname, join, normalize, resolve } from 'path';
import { Repository } from 'typeorm';
import { Book } from '../../../book/entities/book.entity';
import { buildBookSlug } from '../../../book/helpers/book-slug.helper';
import { resolveUploadsRoot } from '../../../../uploads-path.util';

@Injectable()
export class BookVariantImageService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,
  ) {}

  async uploadImages(
    bookId: number,
    files: Express.Multer.File[],
  ): Promise<string[]> {
    if (!Array.isArray(files) || files.length === 0) {
      throw new BadRequestException('Rasm fayllari yuborilmadi');
    }

    const book = await this.bookRepo.findOne({
      where: { id: bookId, isActive: true, isVisibleInWarehouse: true },
      select: { id: true, title: true, slug: true },
    });
    if (!book) {
      throw new BadRequestException('Book topilmadi yoki faol emas');
    }

    const safeBookSlug = (
      book.slug?.trim() ||
      buildBookSlug(book.title) ||
      `book-${book.id}`
    ).trim();
    const uploadsRoot = resolveUploadsRoot();
    const relativeDir = join('books', safeBookSlug);
    const absoluteDir = join(uploadsRoot, relativeDir);
    await mkdir(absoluteDir, { recursive: true });

    const uploadOne = async (file: Express.Multer.File): Promise<string> => {
      const extension = this.resolveImageExtension(file);
      const randomPart = randomBytes(4).toString('hex');
      const fileName = `cover-${Date.now()}-${randomPart}${extension}`;
      await writeFile(join(absoluteDir, fileName), file.buffer);
      return `/${join('uploads', relativeDir, fileName).replace(/\\/g, '/')}`;
    };

    return Promise.all(files.map((file) => uploadOne(file)));
  }

  normalizeImageUrls(values?: string[]): string[] | undefined {
    if (!Array.isArray(values)) return undefined;
    const normalized = values
      .map((value) => String(value ?? '').trim())
      .filter(Boolean);
    return normalized.length > 0 ? normalized : undefined;
  }

  async deleteRemovedUploadFiles(
    previous: string[],
    next: string[],
  ): Promise<void> {
    const keepSet = new Set(
      next.map((value) => String(value ?? '').trim()).filter(Boolean),
    );
    const removed = previous
      .map((value) => String(value ?? '').trim())
      .filter((value) => Boolean(value) && !keepSet.has(value));
    if (removed.length === 0) return;
    for (const imageUrl of removed) {
      const absolutePath = this.resolveLocalUploadAbsolutePath(imageUrl);
      if (!absolutePath) continue;
      try {
        await unlink(absolutePath);
      } catch {
        // File may already be removed or moved.
      }
    }
  }

  private resolveImageExtension(file: Express.Multer.File): string {
    const mime = String(file.mimetype || '').toLowerCase();
    if (mime === 'image/jpeg' || mime === 'image/jpg') return '.jpg';
    if (mime === 'image/png') return '.png';
    if (mime === 'image/webp') return '.webp';
    if (mime === 'image/gif') return '.gif';
    if (mime === 'image/svg+xml') return '.svg';
    return extname(file.originalname || '').toLowerCase() || '.jpg';
  }

  private resolveLocalUploadAbsolutePath(uploadPath: string): string | null {
    const trimmed = String(uploadPath ?? '').trim();
    if (!trimmed.startsWith('/uploads/')) return null;
    const uploadsRoot = resolveUploadsRoot();
    const relativePath = trimmed.replace(/^\/+uploads\/?/, '');
    if (!relativePath) return null;

    const absolutePath = resolve(uploadsRoot, relativePath);
    const normalizedRoot = normalize(resolve(uploadsRoot));
    const normalizedAbsolute = normalize(absolutePath);
    if (!normalizedAbsolute.startsWith(normalizedRoot)) return null;
    return absolutePath;
  }
}
