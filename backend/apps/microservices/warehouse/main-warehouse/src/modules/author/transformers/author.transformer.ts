import type { Author } from '../entities/author.entity';
import type { AuthorResponseDto } from '../dto/author-response.dto';

export function toAuthorResponse(author: Author): AuthorResponseDto {
  return {
    id: author.id,
    name: author.name,
    imageUrl: author.imageUrl ?? null,
    isTop: author.isTop,
    description: author.description ?? null,
    createdAt: author.createdAt,
    updatedAt: author.updatedAt,
  };
}
