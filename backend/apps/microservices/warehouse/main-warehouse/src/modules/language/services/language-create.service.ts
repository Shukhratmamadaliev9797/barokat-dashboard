import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateLanguageDto } from '../dto/create-language.dto';
import { Language } from '../entities/language.entity';
import { LanguageBaseService } from './language-base.service';

@Injectable()
export class LanguageCreateService extends LanguageBaseService {
  async create(dto: CreateLanguageDto): Promise<Language> {
    const rawDocument = dto.languageDocument ?? dto.code;
    if (!rawDocument || !String(rawDocument).trim()) {
      throw new BadRequestException('languageDocument is required');
    }
    const languageDocument = this.normalizeLanguageDocument(rawDocument);
    const name = this.normalizeName(dto.name);
    await this.ensureLanguageDocumentAvailable(languageDocument);
    return this.repo.save(this.repo.create({ languageDocument, name }));
  }
}
