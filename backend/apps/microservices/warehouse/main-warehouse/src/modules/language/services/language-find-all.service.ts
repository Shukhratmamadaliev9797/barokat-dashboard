import { Injectable } from '@nestjs/common';
import { Language } from '../entities/language.entity';
import { LanguageBaseService } from './language-base.service';

@Injectable()
export class LanguageFindAllService extends LanguageBaseService {
  findAll(): Promise<Language[]> {
    return this.repo.find({ where: { isActive: true }, order: { languageDocument: 'ASC' } });
  }
}
