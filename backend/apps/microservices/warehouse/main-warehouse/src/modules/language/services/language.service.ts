import { Injectable } from '@nestjs/common';
import { CreateLanguageDto } from '../dto/create-language.dto';
import { UpdateLanguageDto } from '../dto/update-language.dto';
import { Language } from '../entities/language.entity';
import { LanguageCreateService } from './language-create.service';
import { LanguageFindAllService } from './language-find-all.service';
import { LanguageFindOneService } from './language-find-one.service';
import { LanguageUpdateService } from './language-update.service';
import { LanguageDeleteService } from './language-delete.service';

@Injectable()
export class LanguageService {
  constructor(
    private readonly creator: LanguageCreateService,
    private readonly findAllService: LanguageFindAllService,
    private readonly findOneService: LanguageFindOneService,
    private readonly updater: LanguageUpdateService,
    private readonly remover: LanguageDeleteService,
  ) {}

  findAll(): Promise<Language[]> {
    return this.findAllService.findAll();
  }

  findOne(id: number): Promise<Language> {
    return this.findOneService.findOne(id);
  }

  async create(dto: CreateLanguageDto): Promise<Language> {
    return this.creator.create(dto);
  }

  async update(id: number, dto: UpdateLanguageDto): Promise<Language> {
    return this.updater.update(id, dto);
  }

  async remove(id: number): Promise<void> {
    await this.remover.remove(id);
  }
}
