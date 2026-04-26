import { Injectable } from '@nestjs/common';
import { LanguageBaseService } from './language-base.service';

@Injectable()
export class LanguageDeleteService extends LanguageBaseService {
  async remove(id: number): Promise<void> {
    const language = await this.ensureExists(id);
    language.isActive = false;
    language.deletedAt = new Date();
    await this.repo.save(language);
  }
}
