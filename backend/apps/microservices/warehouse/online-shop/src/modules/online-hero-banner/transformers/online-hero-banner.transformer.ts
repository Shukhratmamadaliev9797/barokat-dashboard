import type { OnlineHeroBanner } from '../entities/online-hero-banner.entity';
import type { OnlineHeroBannerResponseDto } from '../dto/online-hero-banner-response.dto';

export function toOnlineHeroBannerResponse(
  entity: OnlineHeroBanner,
): OnlineHeroBannerResponseDto {
  return {
    id: entity.id,
    imageUrl: entity.imageUrl,
    linkUrl: entity.linkUrl ?? null,
    sortOrder: entity.sortOrder,
    createdAt: entity.createdAt.toISOString(),
    updatedAt: entity.updatedAt.toISOString(),
  };
}

