import type { CategoryResponseDto } from '../dto/category-response.dto';
import type { Category } from '../entities/category.entity';

export function toCategoryResponse(category: Category): CategoryResponseDto {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    itemType: category.itemType,
    isHomeVisible: category.isHomeVisible === true,
    parentId: category.parentId ?? null,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
    children: (category.children ?? []).map((child) =>
      toCategoryResponse(child),
    ),
  };
}
