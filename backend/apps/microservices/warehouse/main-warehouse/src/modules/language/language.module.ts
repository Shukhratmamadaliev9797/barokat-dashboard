import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { LanguageController } from './language.controller';
import { Language } from './entities/language.entity';
import { LanguageService } from './services/language.service';
import { LanguageBaseService } from './services/language-base.service';
import { LanguageCreateService } from './services/language-create.service';
import { LanguageFindAllService } from './services/language-find-all.service';
import { LanguageFindOneService } from './services/language-find-one.service';
import { LanguageUpdateService } from './services/language-update.service';
import { LanguageDeleteService } from './services/language-delete.service';

@Module({
  imports: [TypeOrmModule.forFeature([Language]), AccessControlCoreModule],
  controllers: [LanguageController],
  providers: [
    LanguageService,
    LanguageBaseService,
    LanguageCreateService,
    LanguageFindAllService,
    LanguageFindOneService,
    LanguageUpdateService,
    LanguageDeleteService,
  ],
  exports: [LanguageService],
})
export class LanguageModule {}
