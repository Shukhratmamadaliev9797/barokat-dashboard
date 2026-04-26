import { Injectable } from '@nestjs/common';
import { UpdateLanguageDto } from '../dto/update-language.dto';
import { Language } from '../entities/language.entity';
import { LanguageBaseService } from './language-base.service';

@Injectable()
export class LanguageUpdateService extends LanguageBaseService {
  async update(id: number, dto: UpdateLanguageDto): Promise<Language> {
    const language = await this.ensureExists(id);

    const nextLanguageDocument = dto.languageDocument ?? dto.code;
    if (nextLanguageDocument !== undefined) {
      const languageDocument = this.normalizeLanguageDocument(nextLanguageDocument);
      await this.ensureLanguageDocumentAvailable(languageDocument, id);
      language.languageDocument = languageDocument;
    }

    if (dto.name !== undefined) {
      language.name = this.normalizeName(dto.name);
    }

    return this.repo.save(language);
  }
}
