import { Injectable } from '@nestjs/common';
import { Language } from '../entities/language.entity';
import { LanguageBaseService } from './language-base.service';

@Injectable()
export class LanguageFindOneService extends LanguageBaseService {
  findOne(id: number): Promise<Language> {
    return this.ensureExists(id);
  }
}
