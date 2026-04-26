import type { LanguageResponseDto } from '../dto/language-response.dto';
import type { Language } from '../entities/language.entity';

export function toLanguageResponse(language: Language): LanguageResponseDto {
  return {
    id: language.id,
    languageDocument: language.languageDocument,
    name: language.name,
    createdAt: language.createdAt,
    updatedAt: language.updatedAt,
  };
}
