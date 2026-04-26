import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Language } from '../entities/language.entity';

@Injectable()
export class LanguageBaseService {
  constructor(
    @InjectRepository(Language)
    protected readonly repo: Repository<Language>,
  ) {}

  protected normalizeLanguageDocument(languageDocument: string): string {
    return languageDocument.trim();
  }

  protected normalizeName(name: string): string {
    return name.trim();
  }

  protected async ensureLanguageDocumentAvailable(
    languageDocument: string,
    currentId?: number,
  ): Promise<void> {
    const existing = await this.repo.findOne({
      where: { languageDocument, isActive: true },
    });
    if (existing && existing.id !== currentId) {
      throw new BadRequestException('Bunday languageDocument allaqachon mavjud');
    }
  }

  async ensureExists(id: number): Promise<Language> {
    const language = await this.repo.findOne({
      where: { id, isActive: true },
    });
    if (!language) {
      throw new NotFoundException('Til topilmadi');
    }
    return language;
  }
}
