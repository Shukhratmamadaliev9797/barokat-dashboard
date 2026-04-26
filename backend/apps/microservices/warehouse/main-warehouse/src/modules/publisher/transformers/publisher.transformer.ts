import type { PublisherResponseDto } from '../dto/publisher-response.dto';
import type { Publisher } from '../entities/publisher.entity';

export function toPublisherResponse(publisher: Publisher): PublisherResponseDto {
  return {
    id: publisher.id,
    name: publisher.name,
    imageUrl: publisher.imageUrl ?? null,
    description: publisher.description ?? null,
    itemType: publisher.itemType,
    createdAt: publisher.createdAt,
    updatedAt: publisher.updatedAt,
  };
}
